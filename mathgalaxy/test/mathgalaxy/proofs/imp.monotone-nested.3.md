# 单调有界定理 $\implies$ 闭区间套定理
`imp.monotone-nested` · 推出 · strong 边 · 根 `../`

`thm.monotone-convergence` 单调有界定理 → `lem.nested-intervals` 闭区间套定理

$\{b_n\}$ 的下界），所以 $x \in \bigcap_n I_n$。
5. 若 $y \in \bigcap_n I_n$，则 $a_n \le y \le b_n$ 对一切 $n$ 成立，即 $y$ 是 $\{a_n\}$ 的上界、$\{b_n\}$ 的下界。由确界的最小性得 $a \le y \le b$，故 $y = x$。交集恰含一点。∎

> 第 3 步用区间长度趋于零证明两个端点列极限相同。闭区间包含端点，因而第 4 步的非严格不等式足以推出公共极限属于每个区间。
