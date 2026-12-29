# 对上同调长正合列应用五引理
`imp.quasi-iso-triangle` · 推出 · strong 边 · 根 `../`

`cor.cohomology-cohomological-functor` 导出三角的上同调长列 + `def.quasi-iso` 拟同构 + `def.acyclic-complex` 零调复形 + `def.distinguished-triangle` 导出三角 + `thm.five-lemma` 五引理 → `prop.quasi-iso-triangle` 三角中的拟同构

**第二条。** 按 `def.distinguished-triangle`，三角态射 $(u,v,w)$ 使各方块在同伦范畴中交换，末一竖箭头为 $u[1]$。对两个三角取上同调，由函子性得到两条长正合列之间的交换图，竖箭头依次为 $H^n(u)$、$H^n(v)$、$H^n(w)$、$H^{n+1}(u)$ 等。每个分量的上同调态射左右各两支竖箭头都属于另外两个分量。例如以 $H^n(w)$ 为中心时，四支是
$$H^n(u),\ H^n(v),\ H^{n+1}(u),\ H^{n+1}(v).$$
以 $H^n(v)$ 为中心时，四支是 $H^{n-1}(w),H^n(u),H^n(w),H^{n+1}(u)$。以 $H^n(u)$ 为中心时，四支是 $H^{n-1}(v),H^{n-1}(w),H^n(v),H^n(w)$。若另外两个分量是拟同构，这四支都是同构，由 `thm.five-lemma`，中间一支也是

> 续见 proofs/imp.quasi-iso-triangle.3.md
