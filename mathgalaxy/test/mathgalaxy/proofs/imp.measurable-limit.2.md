# 生成元判定与坐标分解 $\implies$ 可测函数对极限与代数运算封闭
`imp.measurable-limit` · 推出 · strong 边 · 根 `../`

`prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.measurable-product-and-realimag` 积空间与实虚部 + `prop.measurable-criterion` 可测性的两条判定准则 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 → `prop.measurable-closure` 可测函数的封闭性

**③ 极限。** $\liminf_j f_j=\sup_n\inf_{j\ge n}f_j$ 与 $\limsup_j f_j=\inf_n\sup_{j\ge n}f_j$ 由 ①② 可测；$\overline{\mathbb{R}}$ 值函数的极限逐点存在时等于二者。复值情形：$h=u+iv$ 可测当且仅当 $u,v$ 可测（一个方向是与连续函数 $\operatorname{Re},\operatorname{Im}$ 复合；反过来，$\mathbb{C}$ 的开集是可数个开矩形 $I\times J$ 之并，而 $h^{-1}(I\times J)=u^{-1}(I)\cap v^{-1}(J)$）。$f_j\to f$ 等价于实部

> 续见 proofs/imp.measurable-limit.3.md
