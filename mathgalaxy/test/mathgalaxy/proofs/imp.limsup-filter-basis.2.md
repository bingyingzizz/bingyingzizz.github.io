# 确界的包含单调性与有向尾集
`imp.limsup-filter-basis` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.filter` 滤子 + `def.bound` 界与确界 + `def.extended-real` 扩充实数 [−∞,+∞] + `def.net` 网 + `prop.extended-real-complete-order` 扩充实数的确界完备性 → `prop.limsup-filter-basis` 上下极限可沿滤子基计算

故 $\inf_{B\in\mathcal B}\sup_{x\in B}f(x)$ 不大于每个 $\sup_{x\in A}f(x)$，从而不大于原下确界。这给出上极限等式。对下极限，利用 $\inf_{x\in B}f(x)\ge\inf_{x\in A}f(x)$ 和包含关系所得的相反方向不等式，同理得到第二个等式。所有比较都在扩充实数系中进行，不需要对无穷值做加减法。

> 续见 proofs/imp.limsup-filter-basis.3.md
