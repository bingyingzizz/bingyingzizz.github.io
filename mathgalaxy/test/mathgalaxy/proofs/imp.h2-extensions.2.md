# 由截面比较上圈，并由上圈恢复扩张
`imp.h2-extensions` · 推出 · strong 边 · 根 `../`

`def.group-extension` 阿贝尔核群扩张 + `prop.group-extension-action` 阿贝尔核的共轭作用 + `def.cocycle-2` 二维上圈与上边界 + `prop.cocycle-2-quotient` 二次上圈的商与归一化 + `ax.choice` 选择公理 → `thm.h2-group-extensions` 二维上同调分类群扩张

换成 $\sigma'(g)=i(u(g))\sigma(g)$ 时，相乘后将核中的项移到左方，得到
$$c'(g,h)=c(g,h)+u(g)+g\cdot u(h)-u(gh)=(c+\delta u)(g,h).$$
任意另一截面都如此得到。扩张等价把截面送到截面且保留上式中的核元素，所以 $[c]$ 在扩张等价类上良定义。

> 续见 proofs/imp.h2-extensions.3.md
