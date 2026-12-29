# 对上同调长正合列应用五引理
`imp.quasi-iso-triangle` · 推出 · strong 边 · 根 `../`

`cor.cohomology-cohomological-functor` 导出三角的上同调长列 + `def.quasi-iso` 拟同构 + `def.acyclic-complex` 零调复形 + `def.distinguished-triangle` 导出三角 + `thm.five-lemma` 五引理 → `prop.quasi-iso-triangle` 三角中的拟同构

**第一条。** 由 `cor.cohomology-cohomological-functor` 得正合段
$$H^n(K)\xrightarrow{H^n(f)}H^n(L)\to H^n(M)\to H^{n+1}(K)\xrightarrow{H^{n+1}(f)}H^{n+1}(L).$$
按 `def.quasi-iso`，若 $f$ 是拟同构，则两端箭头为同构。于是进入 $H^n(M)$ 的箭头与离开它的箭头都为零，由正合性 $H^n(M)=0$，即 `def.acyclic-complex` 的条件。反之，若各次 $H^n(M)=0$，则每个 $H^n(f)$ 既单又满，在阿贝尔范畴中为同构。

> 续见 proofs/imp.quasi-iso-triangle.2.md
