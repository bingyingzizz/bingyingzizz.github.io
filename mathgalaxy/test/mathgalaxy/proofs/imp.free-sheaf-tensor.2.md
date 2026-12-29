# 由 Yoneda 引理与张量–Hom 伴随
`imp.free-sheaf-tensor` · 推出 · strong 边 · 根 `../`

`prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.internal-hom-representation` 内 Hom 的等化子构造与自由源公式 + `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴 + `lem.yoneda` 米田引理 + `thm.giraud` Giraud 定理 → `prop.free-sheaf-tensor` 自由对象的张量积

$$\begin{aligned}
\operatorname{Hom}_{\mathbb Z}(\mathbb Z[X]\otimes\mathbb Z[Y],N)
&\cong\operatorname{Hom}_{\mathcal T}(X,\underline{\operatorname{Hom}}_{\mathbb Z}(\mathbb Z[Y],N))\\
&\cong\operatorname{Hom}_{\mathcal T}(X,N^Y)\\
&\cong\operatorname{Hom}_{\mathcal T}(X\times Y,N)\\
&\cong\operatorname{Hom}_{\mathbb Z}(\mathbb Z[X\times Y],N).
\end{aligned}$$
第二步由 `prop.internal-hom-representation` 的自由源公

> 续见 proofs/imp.free-sheaf-tensor.3.md
