(() => {
    "use strict";

    // Mirrors quiz.json so the quiz still works when index.html is opened directly via file://
    const FALLBACK_QUESTIONS = [
        {
            id: "lim-1",
            topic: "Limits",
            difficulty: "Easy",
            prompt: "Evaluate the following limit:",
            expression: "lim_{x → 2} (3x^2 − 4x + 1)",
            options: ["3", "5", "7", "9"],
            correctIndex: 1,
            explanation: "Since 3x² − 4x + 1 is a polynomial, it is continuous everywhere. Substitute x = 2 directly: 3(2)² − 4(2) + 1 = 12 − 8 + 1 = 5."
        },
        {
            id: "lim-2",
            topic: "Limits",
            difficulty: "Medium",
            prompt: "Evaluate the following limit:",
            expression: "lim_{x → 3} frac{x^2 − 9}{x − 3}",
            options: ["0", "3", "Does not exist", "6"],
            correctIndex: 3,
            explanation: "Factor the numerator as a difference of squares: (x − 3)(x + 3) / (x − 3). For x ≠ 3, cancel (x − 3) to get x + 3. Substituting x = 3 yields 3 + 3 = 6."
        },
        {
            id: "lim-3",
            topic: "Limits",
            difficulty: "Medium",
            prompt: "Evaluate the following trigonometric limit:",
            expression: "lim_{x → 0} frac{sin(5x)}{x}",
            options: ["5", "1", "0", "frac{1}{5}"],
            correctIndex: 0,
            explanation: "Rewrite the expression as 5 · sin(5x) / (5x). Using the standard limit lim_{u → 0} sin(u)/u = 1 with u = 5x, the limit equals 5 · 1 = 5."
        },
        {
            id: "der-1",
            topic: "Derivatives",
            difficulty: "Easy",
            prompt: "Find the derivative f′(x) of the function:",
            expression: "f(x) = 4x^3 − 7x + 2",
            options: ["4x^2 − 7", "12x^3 − 7", "12x^2 − 7", "12x^2 − 7x"],
            correctIndex: 2,
            explanation: "Apply the power rule term by term: d/dx(4x³) = 12x², d/dx(−7x) = −7, and d/dx(2) = 0. Combining gives f′(x) = 12x² − 7."
        },
        {
            id: "der-2",
            topic: "Derivatives",
            difficulty: "Medium",
            prompt: "Using the chain rule, find the derivative:",
            expression: "frac{d}{dx} [ sin(3x^2) ]",
            options: ["cos(3x^2)", "6x cos(3x^2)", "−6x cos(3x^2)", "3x cos(3x^2)"],
            correctIndex: 1,
            explanation: "Let u = 3x². The derivative of sin(u) is cos(u) · du/dx. Since du/dx = 6x, the result is 6x cos(3x²)."
        },
        {
            id: "der-3",
            topic: "Derivatives",
            difficulty: "Medium",
            prompt: "Find the derivative g′(x) of the product:",
            expression: "g(x) = x^2 e^x",
            options: ["(x^2 + 2x)e^x", "2x e^x", "(x^2 + 2)e^x", "x^2 e^x + 2"],
            correctIndex: 0,
            explanation: "Use the product rule (uv)′ = u′v + uv′ with u = x² and v = eˣ: g′(x) = 2x · eˣ + x² · eˣ = (x² + 2x)eˣ."
        },
        {
            id: "der-4",
            topic: "Derivatives",
            difficulty: "Hard",
            prompt: "Find the derivative h′(x) of the function:",
            expression: "h(x) = ln(x^2 + 1)",
            options: ["frac{1}{x^2 + 1}", "2x ln(x^2 + 1)", "frac{x}{x^2 + 1}", "frac{2x}{x^2 + 1}"],
            correctIndex: 3,
            explanation: "By the chain rule, d/dx[ln(u)] = u′ / u. With u = x² + 1 and u′ = 2x, we get h′(x) = 2x / (x² + 1)."
        },
        {
            id: "int-1",
            topic: "Integrals",
            difficulty: "Easy",
            prompt: "Evaluate the indefinite integral:",
            expression: "int (6x^2 + 2x) dx",
            options: ["12x + 2 + C", "2x^3 + x^2 + C", "3x^3 + x^2 + C", "2x^3 + 2x^2 + C"],
            correctIndex: 1,
            explanation: "Apply the reverse power rule: ∫ 6x² dx = (6/3)x³ = 2x³ and ∫ 2x dx = (2/2)x² = x². Adding the constant of integration gives 2x³ + x² + C."
        },
        {
            id: "int-2",
            topic: "Integrals",
            difficulty: "Medium",
            prompt: "Evaluate the definite integral:",
            expression: "int_{0}^{2} 3x^2 dx",
            options: ["4", "6", "8", "12"],
            correctIndex: 2,
            explanation: "An antiderivative of 3x² is x³. By the Fundamental Theorem of Calculus, evaluate [x³] from 0 to 2: 2³ − 0³ = 8 − 0 = 8."
        },
        {
            id: "int-3",
            topic: "Integrals",
            difficulty: "Hard",
            prompt: "Evaluate the definite integral:",
            expression: "int_{0}^{π} sin(x) dx",
            options: ["2", "0", "1", "−2"],
            correctIndex: 0,
            explanation: "An antiderivative of sin(x) is −cos(x). Evaluating from 0 to π gives −cos(π) − (−cos(0)) = −(−1) + 1 = 2."
        },
        {
            id: "app-1",
            topic: "Applications",
            difficulty: "Medium",
            prompt: "Find the slope of the tangent line to the curve at x = 2:",
            expression: "y = x^3 − 3x",
            options: ["2", "6", "12", "9"],
            correctIndex: 3,
            explanation: "Differentiate to find the slope function: y′ = 3x² − 3. At x = 2, the slope is 3(2)² − 3 = 12 − 3 = 9."
        },
        {
            id: "app-2",
            topic: "Applications",
            difficulty: "Hard",
            prompt: "At what value of x does the function attain its global minimum?",
            expression: "f(x) = x^2 − 6x + 11",
            options: ["x = −3", "x = 2", "x = 3", "x = 6"],
            correctIndex: 2,
            explanation: "Set the first derivative to zero: f′(x) = 2x − 6 = 0, so x = 3. Since f″(x) = 2 > 0 everywhere, the curve is concave up and x = 3 is the global minimum."
        }
    ];

    const OPENTDB_URL = "https://opentdb.com/api.php?amount=10&category=19&type=multiple";

    const LETTERS = ["A", "B", "C", "D"];

    const state = {
        source: "local", // "local" | "api"
        localQuestions: [],
        apiQuestions: [],
        apiLoading: false,
        apiError: "",
        allQuestions: [],
        activeTopic: "All",
        activeQuestions: [],
        currentIndex: 0,
        // Pending radio choice before clicking Submit, keyed by question id
        selectedById: new Map(),
        // Submitted choice after clicking Submit, keyed by question id
        submittedById: new Map(),
        view: "quiz"
    };

    const el = {
        scoreDisplay: document.getElementById("score-display"),
        sourceLocalBtn: document.getElementById("source-local-btn"),
        sourceApiBtn: document.getElementById("source-api-btn"),
        sourceNote: document.getElementById("source-note"),
        refreshApiBtn: document.getElementById("refresh-api-btn"),
        statusCard: document.getElementById("status-card"),
        statusSpinner: document.getElementById("status-spinner"),
        statusMessage: document.getElementById("status-message"),
        statusActions: document.getElementById("status-actions"),
        retryApiBtn: document.getElementById("retry-api-btn"),
        fallbackLocalBtn: document.getElementById("fallback-local-btn"),
        topicBar: document.querySelector(".topic-bar"),
        topicPills: document.getElementById("topic-pills"),
        finishBtn: document.getElementById("finish-btn"),
        quizView: document.getElementById("quiz-view"),
        resultsView: document.getElementById("results-view"),
        progressFill: document.getElementById("progress-fill"),
        questionCounter: document.getElementById("question-counter"),
        topicBadge: document.getElementById("topic-badge"),
        difficultyBadge: document.getElementById("difficulty-badge"),
        questionPrompt: document.getElementById("question-prompt"),
        questionExpression: document.getElementById("question-expression"),
        optionsList: document.getElementById("options-list"),
        feedbackPanel: document.getElementById("feedback-panel"),
        feedbackHeading: document.getElementById("feedback-heading"),
        feedbackExplanation: document.getElementById("feedback-explanation"),
        submitBtn: document.getElementById("submit-btn"),
        nextBtn: document.getElementById("next-btn"),
        selectionHint: document.getElementById("selection-hint"),
        prevBtn: document.getElementById("prev-btn"),
        skipBtn: document.getElementById("skip-btn"),
        questionDots: document.getElementById("question-dots"),
        resultsRing: document.getElementById("results-ring"),
        resultsPercent: document.getElementById("results-percent"),
        resultsTitle: document.getElementById("results-title"),
        resultsSubtitle: document.getElementById("results-subtitle"),
        topicBreakdown: document.getElementById("topic-breakdown"),
        restartBtn: document.getElementById("restart-btn"),
        retryMissedBtn: document.getElementById("retry-missed-btn"),
        backToQuizBtn: document.getElementById("back-to-quiz-btn"),
        reviewList: document.getElementById("review-list")
    };

    /**
     * Safely formats lightweight calculus tokens into DOM nodes (no innerHTML):
     * - lim_{sub}
     * - int_{low}^{high} or int
     * - frac{num}{den}
     * - base^exp (single char/digit)
     */
    function buildMathFragment(source) {
        const frag = document.createDocumentFragment();
        let i = 0;

        const readBraced = () => {
            if (source[i] !== "{") {
                return null;
            }
            let depth = 1;
            const start = i + 1;
            i += 1;
            while (i < source.length && depth > 0) {
                if (source[i] === "{") depth += 1;
                if (source[i] === "}") depth -= 1;
                i += 1;
            }
            return source.slice(start, i - 1);
        };

        const appendPlain = (text) => {
            if (!text) return;
            frag.appendChild(document.createTextNode(text));
        };

        let buffer = "";
        const flushBuffer = () => {
            if (buffer) {
                appendPlain(buffer);
                buffer = "";
            }
        };

        while (i < source.length) {
            if (source.startsWith("lim_{", i)) {
                flushBuffer();
                i += 4;
                const subText = readBraced() || "";
                const wrap = document.createElement("span");
                wrap.className = "math-lim";
                const op = document.createElement("span");
                op.className = "math-lim-op";
                op.textContent = "lim";
                const sub = document.createElement("span");
                sub.className = "math-lim-sub";
                sub.textContent = subText;
                wrap.append(op, sub);
                frag.appendChild(wrap);
                continue;
            }

            if (source.startsWith("int_{", i)) {
                flushBuffer();
                i += 4;
                const lowText = readBraced() || "";
                let highText = "";
                if (source.startsWith("^{", i)) {
                    i += 1;
                    highText = readBraced() || "";
                }
                const wrap = document.createElement("span");
                wrap.className = "math-int";
                const sym = document.createElement("span");
                sym.className = "math-int-sym";
                sym.textContent = "∫";
                const bounds = document.createElement("span");
                bounds.className = "math-int-bounds";
                const hi = document.createElement("span");
                hi.textContent = highText;
                const lo = document.createElement("span");
                lo.textContent = lowText;
                bounds.append(hi, lo);
                wrap.append(sym, bounds);
                frag.appendChild(wrap);
                continue;
            }

            if (
                source.startsWith("int", i) &&
                (i === 0 || !/[a-zA-Z]/.test(source[i - 1])) &&
                (i + 3 >= source.length || !/[a-zA-Z]/.test(source[i + 3]))
            ) {
                flushBuffer();
                const sym = document.createElement("span");
                sym.className = "math-int-sym";
                sym.textContent = "∫";
                frag.appendChild(sym);
                i += 3;
                continue;
            }

            if (source.startsWith("frac{", i)) {
                flushBuffer();
                i += 4;
                const numText = readBraced() || "";
                const denText = source[i] === "{" ? readBraced() || "" : "";
                const frac = document.createElement("span");
                frac.className = "math-frac";
                const num = document.createElement("span");
                num.className = "math-frac-num";
                num.appendChild(buildMathFragment(numText));
                const den = document.createElement("span");
                den.className = "math-frac-den";
                den.appendChild(buildMathFragment(denText));
                frac.append(num, den);
                frag.appendChild(frac);
                continue;
            }

            if (source[i] === "^" && i + 1 < source.length) {
                flushBuffer();
                i += 1;
                const expText = source[i] === "{" ? readBraced() || "" : source[i++];
                const sup = document.createElement("sup");
                sup.className = "math-sup";
                sup.textContent = expText;
                frag.appendChild(sup);
                continue;
            }

            buffer += source[i];
            i += 1;
        }

        flushBuffer();
        return frag;
    }

    function createMathSpan(text, className = "math-inline", rawText = false) {
        const span = document.createElement("span");
        span.className = className;
        if (rawText) {
            span.textContent = text;
        } else {
            span.appendChild(buildMathFragment(text));
        }
        return span;
    }

    function decodeHtmlEntities(value) {
        const doc = new DOMParser().parseFromString(value, "text/html");
        return doc.documentElement.textContent || "";
    }

    function shuffle(items) {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function formatDifficulty(level) {
        if (!level) return "Medium";
        return level.charAt(0).toUpperCase() + level.slice(1).toLowerCase();
    }

    function normalizeOpenTdbQuestions(results, batchSeed) {
        return results.map((item, idx) => {
            const correctText = decodeHtmlEntities(item.correct_answer);
            const options = shuffle([
                correctText,
                ...item.incorrect_answers.map((ans) => decodeHtmlEntities(ans))
            ]);
            const correctIndex = options.indexOf(correctText);
            return {
                id: `api-${batchSeed}-${idx}`,
                topic: "Mathematics",
                difficulty: formatDifficulty(item.difficulty),
                prompt: decodeHtmlEntities(item.question),
                expression: "",
                options,
                correctIndex,
                explanation: "Source: Open Trivia DB (Science: Mathematics).",
                rawText: true
            };
        });
    }

    async function loadApiQuestions() {
        state.apiLoading = true;
        state.apiError = "";
        state.view = "quiz";
        render();

        try {
            const response = await fetch(OPENTDB_URL);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            if (data.response_code === 5) {
                throw new Error("Rate limit reached — please wait a few seconds and try again.");
            }
            if (data.response_code !== 0 || !Array.isArray(data.results) || data.results.length === 0) {
                throw new Error("The API did not return any questions. Please try again.");
            }

            // Clear previous API answers when loading a fresh batch
            for (const q of state.apiQuestions) {
                state.selectedById.delete(q.id);
                state.submittedById.delete(q.id);
            }

            state.apiQuestions = normalizeOpenTdbQuestions(data.results, Date.now());
            if (state.source === "api") {
                state.allQuestions = [...state.apiQuestions];
                state.activeTopic = "All";
                state.activeQuestions = [...state.allQuestions];
                state.currentIndex = 0;
            }
        } catch (err) {
            state.apiError =
                err instanceof TypeError
                    ? "Could not reach Open Trivia DB. Check your internet connection and try again."
                    : err.message || "Failed to load questions from Open Trivia DB.";
        } finally {
            state.apiLoading = false;
            render();
        }
    }

    function switchSource(nextSource) {
        if (nextSource === "local") {
            state.source = "local";
            state.apiError = "";
            state.allQuestions = [...state.localQuestions];
            state.activeTopic = "All";
            state.activeQuestions = [...state.allQuestions];
            state.currentIndex = 0;
            state.view = "quiz";
            render();
            return;
        }

        state.source = "api";
        if (state.apiQuestions.length > 0 && !state.apiError) {
            state.allQuestions = [...state.apiQuestions];
            state.activeTopic = "All";
            state.activeQuestions = [...state.allQuestions];
            state.currentIndex = 0;
            state.view = "quiz";
            render();
        } else {
            loadApiQuestions();
        }
    }

    async function loadQuestions() {
        try {
            const response = await fetch("./quiz.json");
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            if (!Array.isArray(data) || data.length === 0) {
                throw new Error("Empty quiz data");
            }
            return data;
        } catch {
            return FALLBACK_QUESTIONS;
        }
    }

    function getTopics() {
        const seen = new Set();
        for (const q of state.allQuestions) {
            seen.add(q.topic);
        }
        return ["All", ...seen];
    }

    function getScoreStats(questions = state.activeQuestions) {
        let answered = 0;
        let correct = 0;
        for (const q of questions) {
            if (state.submittedById.has(q.id)) {
                answered += 1;
                if (state.submittedById.get(q.id) === q.correctIndex) {
                    correct += 1;
                }
            }
        }
        return { answered, correct, total: questions.length };
    }

    function setActiveTopic(topic) {
        state.activeTopic = topic;
        state.activeQuestions =
            topic === "All"
                ? [...state.allQuestions]
                : state.allQuestions.filter((q) => q.topic === topic);
        state.currentIndex = 0;
        state.view = "quiz";
        render();
    }

    function renderTopicPills() {
        const topics = getTopics();
        el.topicPills.innerHTML = "";
        for (const topic of topics) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "topic-pill" + (topic === state.activeTopic ? " active" : "");
            const count =
                topic === "All"
                    ? state.allQuestions.length
                    : state.allQuestions.filter((q) => q.topic === topic).length;
            btn.textContent = `${topic} (${count})`;
            btn.setAttribute("aria-pressed", String(topic === state.activeTopic));
            btn.addEventListener("click", () => setActiveTopic(topic));
            el.topicPills.appendChild(btn);
        }
    }

    function renderScore() {
        const { answered, correct, total } = getScoreStats();
        el.scoreDisplay.textContent = `${correct} / ${answered}`;
        const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
        el.progressFill.style.width = `${pct}%`;
        el.finishBtn.hidden = answered === 0 || state.view === "results";
    }

    function renderQuestion() {
        const q = state.activeQuestions[state.currentIndex];
        if (!q) return;

        const total = state.activeQuestions.length;
        const isSubmitted = state.submittedById.has(q.id);
        const submittedChoice = state.submittedById.get(q.id);
        const pendingChoice = state.selectedById.get(q.id);
        const isCorrect = isSubmitted && submittedChoice === q.correctIndex;

        el.questionCounter.textContent = `Question ${state.currentIndex + 1} of ${total}`;
        el.topicBadge.textContent = q.topic;
        el.difficultyBadge.textContent = q.difficulty;
        el.difficultyBadge.dataset.level = q.difficulty;

        el.questionPrompt.textContent = q.prompt;

        if (q.expression) {
            el.questionExpression.hidden = false;
            el.questionExpression.innerHTML = "";
            el.questionExpression.appendChild(createMathSpan(q.expression, "math-expr"));
        } else {
            el.questionExpression.hidden = true;
            el.questionExpression.innerHTML = "";
        }

        // Options
        el.optionsList.innerHTML = "";
        q.options.forEach((optText, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";

            const isSelected = !isSubmitted && pendingChoice === idx;
            if (isSelected) btn.classList.add("selected");

            if (isSubmitted) {
                btn.disabled = true;
                if (idx === q.correctIndex) {
                    btn.classList.add("correct");
                } else if (idx === submittedChoice) {
                    btn.classList.add("incorrect");
                } else {
                    btn.classList.add("muted");
                }
            }

            btn.setAttribute("aria-pressed", String(isSelected || (isSubmitted && submittedChoice === idx)));

            const keySpan = document.createElement("span");
            keySpan.className = "option-key";
            keySpan.textContent = LETTERS[idx] || String(idx + 1);

            const textSpan = document.createElement("span");
            textSpan.className = "option-text";
            textSpan.appendChild(createMathSpan(optText, "math-inline", Boolean(q.rawText)));

            btn.append(keySpan, textSpan);

            if (isSubmitted && (idx === q.correctIndex || idx === submittedChoice)) {
                const status = document.createElement("span");
                status.className = "option-status";
                status.textContent = idx === q.correctIndex ? "Correct" : "Your answer";
                btn.appendChild(status);
            }

            btn.addEventListener("click", () => selectOption(idx));
            el.optionsList.appendChild(btn);
        });

        // Feedback
        if (isSubmitted) {
            el.feedbackPanel.hidden = false;
            el.feedbackPanel.className = "feedback-panel " + (isCorrect ? "correct" : "incorrect");
            el.feedbackHeading.textContent = isCorrect
                ? "Correct!"
                : `Not quite — the correct answer is ${LETTERS[q.correctIndex]}.`;
            el.feedbackExplanation.textContent = q.explanation;
        } else {
            el.feedbackPanel.hidden = true;
        }

        // Actions
        const { answered } = getScoreStats();
        const allAnswered = answered === total;
        const isLast = state.currentIndex === total - 1;

        if (isSubmitted) {
            el.submitBtn.hidden = true;
            el.nextBtn.hidden = false;
            el.nextBtn.textContent = allAnswered
                ? "View Results"
                : isLast
                  ? "Jump to Unanswered"
                  : "Next Question";
            el.selectionHint.textContent = allAnswered
                ? "All questions answered"
                : `${total - answered} remaining`;
        } else {
            el.submitBtn.hidden = false;
            el.submitBtn.disabled = pendingChoice === undefined;
            el.nextBtn.hidden = true;
            el.selectionHint.textContent =
                pendingChoice === undefined
                    ? "Select an option, then submit"
                    : `Selected ${LETTERS[pendingChoice]} — ready to submit`;
        }

        // Footer nav
        el.prevBtn.disabled = state.currentIndex === 0;
        if (isSubmitted) {
            el.skipBtn.textContent = allAnswered ? "Results" : "Next";
            el.skipBtn.disabled = false;
        } else {
            el.skipBtn.textContent = "Skip";
            el.skipBtn.disabled = isLast;
        }

        renderDots();
    }

    function renderDots() {
        el.questionDots.innerHTML = "";
        state.activeQuestions.forEach((q, idx) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "dot-btn";
            dot.textContent = String(idx + 1);
            dot.setAttribute("role", "tab");
            dot.setAttribute("aria-label", `Question ${idx + 1}`);
            dot.setAttribute("aria-selected", String(idx === state.currentIndex));

            if (idx === state.currentIndex) {
                dot.classList.add("current");
            }
            if (state.submittedById.has(q.id)) {
                const correct = state.submittedById.get(q.id) === q.correctIndex;
                dot.classList.add(correct ? "correct" : "incorrect");
            }

            dot.addEventListener("click", () => {
                state.currentIndex = idx;
                renderQuestion();
            });
            el.questionDots.appendChild(dot);
        });
    }

    function renderResults() {
        const { answered, correct, total } = getScoreStats();
        const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

        el.resultsRing.style.setProperty("--pct", `${percent}%`);
        el.resultsPercent.textContent = `${percent}%`;

        let title = "Keep practicing!";
        if (percent === 100 && answered === total) {
            title = "Perfect score!";
        } else if (percent >= 80) {
            title = "Strong calculus mastery!";
        } else if (percent >= 60) {
            title = "Solid progress!";
        }
        el.resultsTitle.textContent = title;
        el.resultsSubtitle.textContent = `You got ${correct} out of ${total} right (${answered} submitted).`;

        // Breakdown by topic
        el.topicBreakdown.innerHTML = "";
        const topicMap = new Map();
        for (const q of state.activeQuestions) {
            if (!topicMap.has(q.topic)) {
                topicMap.set(q.topic, { correct: 0, total: 0 });
            }
            const entry = topicMap.get(q.topic);
            entry.total += 1;
            if (state.submittedById.get(q.id) === q.correctIndex) {
                entry.correct += 1;
            }
        }

        for (const [topic, stats] of topicMap.entries()) {
            const row = document.createElement("div");
            row.className = "breakdown-row";

            const label = document.createElement("span");
            label.className = "breakdown-topic";
            label.textContent = topic;

            const bar = document.createElement("div");
            bar.className = "breakdown-bar";
            const fill = document.createElement("div");
            fill.className = "breakdown-bar-fill";
            fill.style.width = `${Math.round((stats.correct / stats.total) * 100)}%`;
            bar.appendChild(fill);

            const count = document.createElement("span");
            count.className = "breakdown-count";
            count.textContent = `${stats.correct} / ${stats.total}`;

            row.append(label, bar, count);
            el.topicBreakdown.appendChild(row);
        }

        // Retry missed visibility
        const hasMissed = state.activeQuestions.some(
            (q) => state.submittedById.has(q.id) && state.submittedById.get(q.id) !== q.correctIndex
        );
        el.retryMissedBtn.hidden = !hasMissed;

        // Review list
        el.reviewList.innerHTML = "";
        state.activeQuestions.forEach((q, idx) => {
            const submitted = state.submittedById.get(q.id);
            const isAnswered = submitted !== undefined;
            const isCorrect = isAnswered && submitted === q.correctIndex;

            const item = document.createElement("article");
            item.className = "review-item" + (isAnswered ? (isCorrect ? " correct" : " incorrect") : "");

            const head = document.createElement("div");
            head.className = "review-item-head";

            const topicSpan = document.createElement("span");
            topicSpan.className = "review-topic";
            topicSpan.textContent = `Q${idx + 1} · ${q.topic} · ${q.difficulty}`;

            const badge = document.createElement("span");
            badge.className =
                "review-badge " + (isAnswered ? (isCorrect ? "correct" : "incorrect") : "unanswered");
            badge.textContent = isAnswered ? (isCorrect ? "Correct" : "Incorrect") : "Unanswered";

            head.append(topicSpan, badge);

            const prompt = document.createElement("p");
            prompt.className = "review-question";
            prompt.textContent = q.prompt;

            item.append(head, prompt);

            if (q.expression) {
                const expr = document.createElement("div");
                expr.className = "review-expression";
                expr.appendChild(createMathSpan(q.expression, "math-expr"));
                item.appendChild(expr);
            }

            const answers = document.createElement("p");
            answers.className = "review-answers";
            if (isAnswered && !isCorrect) {
                answers.append(
                    document.createTextNode("Your answer: "),
                    createMathSpan(q.options[submitted], "math-inline", Boolean(q.rawText)),
                    document.createTextNode("  ·  Correct answer: "),
                    createMathSpan(q.options[q.correctIndex], "math-inline", Boolean(q.rawText))
                );
            } else {
                answers.append(
                    document.createTextNode("Correct answer: "),
                    createMathSpan(q.options[q.correctIndex], "math-inline", Boolean(q.rawText))
                );
            }

            const exp = document.createElement("p");
            exp.className = "review-explanation";
            exp.textContent = q.explanation;

            item.append(answers, exp);
            el.reviewList.appendChild(item);
        });
    }

    function renderSourceBar() {
        const isApi = state.source === "api";
        el.sourceLocalBtn.classList.toggle("active", !isApi);
        el.sourceLocalBtn.setAttribute("aria-selected", String(!isApi));
        el.sourceApiBtn.classList.toggle("active", isApi);
        el.sourceApiBtn.setAttribute("aria-selected", String(isApi));
        el.sourceNote.hidden = !isApi;
        el.refreshApiBtn.hidden = !isApi;
        el.refreshApiBtn.disabled = state.apiLoading;
    }

    function render() {
        renderSourceBar();

        const isApiBlocking = state.source === "api" && (state.apiLoading || Boolean(state.apiError));
        if (isApiBlocking) {
            el.statusCard.hidden = false;
            el.statusSpinner.hidden = !state.apiLoading;
            el.statusMessage.textContent = state.apiLoading
                ? "Loading live math questions from Open Trivia DB…"
                : state.apiError;
            el.statusActions.hidden = state.apiLoading;
            el.topicBar.hidden = true;
            el.quizView.hidden = true;
            el.resultsView.hidden = true;
            el.scoreDisplay.textContent = "0 / 0";
            return;
        }

        el.statusCard.hidden = true;
        el.topicBar.hidden = false;

        renderTopicPills();
        renderScore();

        const showResults = state.view === "results";
        el.quizView.hidden = showResults;
        el.resultsView.hidden = !showResults;

        if (showResults) {
            renderResults();
        } else {
            renderQuestion();
        }
    }

    function selectOption(idx) {
        const q = state.activeQuestions[state.currentIndex];
        if (!q || state.submittedById.has(q.id)) return;
        state.selectedById.set(q.id, idx);
        renderQuestion();
    }

    function submitCurrentAnswer() {
        const q = state.activeQuestions[state.currentIndex];
        if (!q || state.submittedById.has(q.id)) return;
        const choice = state.selectedById.get(q.id);
        if (choice === undefined) return;
        state.submittedById.set(q.id, choice);
        renderScore();
        renderQuestion();
    }

    function findNextUnansweredIndex() {
        const total = state.activeQuestions.length;
        for (let offset = 1; offset <= total; offset += 1) {
            const idx = (state.currentIndex + offset) % total;
            if (!state.submittedById.has(state.activeQuestions[idx].id)) {
                return idx;
            }
        }
        return -1;
    }

    function goNext() {
        const { answered, total } = getScoreStats();
        if (answered === total) {
            state.view = "results";
            render();
            return;
        }
        if (state.currentIndex < total - 1) {
            state.currentIndex += 1;
        } else {
            const nextUnanswered = findNextUnansweredIndex();
            if (nextUnanswered !== -1) {
                state.currentIndex = nextUnanswered;
            }
        }
        renderQuestion();
    }

    function restartQuiz() {
        state.activeQuestions =
            state.activeTopic === "All"
                ? [...state.allQuestions]
                : state.allQuestions.filter((q) => q.topic === state.activeTopic);
        for (const q of state.activeQuestions) {
            state.selectedById.delete(q.id);
            state.submittedById.delete(q.id);
        }
        state.currentIndex = 0;
        state.view = "quiz";
        render();
    }

    function retryMissed() {
        const missed = state.activeQuestions.filter(
            (q) => state.submittedById.has(q.id) && state.submittedById.get(q.id) !== q.correctIndex
        );
        if (missed.length === 0) return;

        for (const q of missed) {
            state.selectedById.delete(q.id);
            state.submittedById.delete(q.id);
        }
        state.activeQuestions = missed;
        state.currentIndex = 0;
        state.view = "quiz";
        render();
    }

    function bindEvents() {
        el.sourceLocalBtn.addEventListener("click", () => switchSource("local"));
        el.sourceApiBtn.addEventListener("click", () => switchSource("api"));
        el.refreshApiBtn.addEventListener("click", () => {
            if (!state.apiLoading) {
                loadApiQuestions();
            }
        });
        el.retryApiBtn.addEventListener("click", loadApiQuestions);
        el.fallbackLocalBtn.addEventListener("click", () => switchSource("local"));
        el.submitBtn.addEventListener("click", submitCurrentAnswer);
        el.nextBtn.addEventListener("click", goNext);
        el.prevBtn.addEventListener("click", () => {
            if (state.currentIndex > 0) {
                state.currentIndex -= 1;
                renderQuestion();
            }
        });
        el.skipBtn.addEventListener("click", () => {
            const q = state.activeQuestions[state.currentIndex];
            if (q && state.submittedById.has(q.id)) {
                goNext();
                return;
            }
            if (state.currentIndex < state.activeQuestions.length - 1) {
                state.currentIndex += 1;
                renderQuestion();
            }
        });
        el.finishBtn.addEventListener("click", () => {
            state.view = "results";
            render();
        });
        el.restartBtn.addEventListener("click", restartQuiz);
        el.retryMissedBtn.addEventListener("click", retryMissed);
        el.backToQuizBtn.addEventListener("click", () => {
            state.view = "quiz";
            render();
        });

        document.addEventListener("keydown", (event) => {
            if (state.view !== "quiz") return;
            if (event.metaKey || event.ctrlKey || event.altKey) return;

            const q = state.activeQuestions[state.currentIndex];
            if (!q) return;

            const key = event.key.toLowerCase();
            const optionIdx =
                key === "a" || key === "1"
                    ? 0
                    : key === "b" || key === "2"
                      ? 1
                      : key === "c" || key === "3"
                        ? 2
                        : key === "d" || key === "4"
                          ? 3
                          : -1;

            if (optionIdx !== -1 && optionIdx < q.options.length) {
                event.preventDefault();
                selectOption(optionIdx);
                return;
            }

            if (key === "enter") {
                const activeTag = document.activeElement?.tagName;
                if (activeTag === "BUTTON") return;
                if (state.submittedById.has(q.id)) {
                    event.preventDefault();
                    goNext();
                } else if (state.selectedById.has(q.id)) {
                    event.preventDefault();
                    submitCurrentAnswer();
                }
            }
        });
    }

    async function init() {
        bindEvents();
        state.localQuestions = await loadQuestions();
        state.allQuestions = [...state.localQuestions];
        state.activeQuestions = [...state.allQuestions];
        render();
    }

    init();
})();
