# Stonean 截面公式与自由对象的投射性 $\implies$ $\operatorname{RHom}(\mathbb{Z}[E],N)\cong N^E$
`imp.rhom-ze-powers` · 推出 · strong 边 · 根 `../`

`lem.ext-stonean-section` Stonean 上 Ext 的截面公式 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `def.internal-hom` 内 Hom + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `prop.free-sheaf-tensor` 自由对象的张量积 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间 → `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom

每个 $\mathbb{Z}[S]$ 投射（`lem.stonean-projective`），直和仍投射（满态射下，各分量同态可分别提升再合成）。所以 $n>0$ 时上述 Ext 为零；$n=0$ 时
$$\operatorname{Hom}\Bigl(\bigoplus_{e\in E}\mathbb{Z}[S],\,N\Bigr)\cong\prod_{e\in E}N(S)=\bigl(N^{E}\bigr)(S).$$

> 续见 proofs/imp.rhom-ze-powers.5.md
