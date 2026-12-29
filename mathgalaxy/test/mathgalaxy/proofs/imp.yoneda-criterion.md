# 米田双射把万有元素对应到自然同构
`imp.yoneda-criterion` · 推出 · strong 边 · 根 `../`

`lem.yoneda` 米田引理 + `def.representable` 表示函子 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 → `thm.represented-criterion` 表示的两个定义等价

由 `lem.yoneda`，自然变换 $\alpha : h^{X} \implies F$ 与元素 $s \in F(X)$ 一一对应。由 $\alpha$ 得到 $s = \alpha_{X}(1_{X})$，由 $s$ 得到的 $\alpha$ 有分量

$$\alpha_{Y} : \operatorname{Hom}_{\mathcal{C}}(X, Y) \to F(Y), \qquad f \mapsto F(f)(s).$$

固定一对这样的 $\alpha$ 与 $s$。按 `def.representable`，$(X, s)$ 万有是指对每个 $Y$ 与每个 $t \in F(Y)$，恰有一个 $f : X \to Y$ 满足 $F(f)(s) = t$。代入分量公式，这正是说每个 $\alpha_{Y}$ 都是双射。由 `prop.natural-iso-pointwise`，这又等价于 $\alpha$ 是自然同构。

> 续见 proofs/imp.yoneda-criterion.2.md
