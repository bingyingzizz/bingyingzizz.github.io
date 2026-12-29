# 逐分量提升后用余积泛性质
`imp.projective-coproduct` · 推出 · strong 边 · 根 `../`

`def.projective-object` 投射 / 内射对象 + `ax.choice` 选择公理 + `def.product` 积 / 余积 → `prop.projective-coproduct` 投射对象的余积投射

设 $P_{i}$（$i \in I$）都投射，$Q := \coprod_{i} P_{i}$，带余射 $\iota_{i} : P_{i} \to Q$。任给满态射 $e : X \twoheadrightarrow Y$ 与 $f : Q \to Y$，要造 $g$ 使 $e g = f$：
- 限制到每个分量，$f \iota_{i} : P_{i} \to Y$。因为 $P_{i}$ 投射，可借 `ax.choice`同时选取 $g_{i} : P_{i} \to X$ 使 $e g_{i} = f \iota_{i}$；
- 余积的**泛性质**给出唯一的 $g : Q \to X$ 使 $g \iota_{i} = g_{i}$（对所有 $i$）；
- 于是 $e g \iota_{i} = e g_{i} = f \iota_{i}$ 对所有 $i$ 成立，再由余积泛性质的**唯一性**得 $e g = f$。

在反范畴中，内射对象变为投射对象，积变为余积。应用刚证的结论即得内射对象的积仍内射。
