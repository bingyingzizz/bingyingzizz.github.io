# 比较与外微分交换的零次导子在函数上的作用
`imp.mf2-cartan-formula` · 推出 · strong 边 · 根 `../`

**由函数上的值确定导子。** 任一这样的导子都是局部的：若形式在一点附近消失，对该邻域与该点的补集组成的开覆盖用 `thm.smooth-partition-unity`，从属于前者的函数在该点附近为一。对其与形式的零乘积用导子法则，知形式的导数在该点也为零。局部函数同样可用截断在更小邻域上延拓为全局函数。故一个保次数 $0$、与 $\mathrm{d}$ 交换的导子，由它在 $C^{\infty}(M)$ 上的值决定：局部任意 $k$-形式是 $\sum f_{0}\,\mathrm{d}g_{1}\wedge\cdots\wedge\mathrm{d}g_{k}$ 的有限和（每个系数写成这样的形状靠 $k$-形式的局部展开），而导子性给出

$$D(f_{0}\,\mathrm{d}g_{1}\wedge\cdots\wedge\mathrm{d}g_{k}) = D(f_{0})\,\mathrm{d}g_{1}\wedge\cdots + f_{0}\,D(\mathrm{d}g_{1}\wedge\cdots\wedge\mathrm{d}g_{k}),$$

> 续见 proofs/imp.mf2-cartan-formula.8.md
