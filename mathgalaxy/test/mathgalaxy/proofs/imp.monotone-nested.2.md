# 单调有界定理 $\implies$ 闭区间套定理
`imp.monotone-nested` · 推出 · strong 边 · 根 `../`

`thm.monotone-convergence` 单调有界定理 → `lem.nested-intervals` 闭区间套定理

1. 由 $I_{n+1} \subseteq I_n$ 得 $a_1 \le a_2 \le \cdots$ 且 $b_1 \ge b_2 \ge \cdots$。于是 $\{a_n\}$ 递增且有上界 $b_1$，$\{b_n\}$ 递减且有下界 $a_1$。
2. 由单调有界定理，$a_n \to a$、$b_n \to b$，其中 $a = \sup_n a_n$、$b = \inf_n b_n$。
3. 对任意 $m, n$，取 $k = \max\{m, n\}$，由嵌套得 $a_m \le a_k \le b_k \le b_n$。故每个 $b_n$ 都是 $\{a_m\}$ 的上界，于是 $a \le b_n$，进而 $a \le b$。由 $a_n \le a \le b \le b_n$ 得 $0 \le b - a \le b_n - a_n$ 对一切 $n$ 成立。又 $b_n - a_n \to 0$，$b - a$ 小于任一正数，故 $a = b$，记这个公共值为 $x$。
4. 对每个 $n$ 有 $a_n \le x \le b_n$（$x$ 是 $\{a_n\}$ 的上界、又是 

> 续见 proofs/imp.monotone-nested.3.md
