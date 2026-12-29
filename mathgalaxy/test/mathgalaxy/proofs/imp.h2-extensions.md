# 由截面比较上圈，并由上圈恢复扩张
`imp.h2-extensions` · 推出 · strong 边 · 根 `../`

`def.group-extension` 阿贝尔核群扩张 + `prop.group-extension-action` 阿贝尔核的共轭作用 + `def.cocycle-2` 二维上圈与上边界 + `prop.cocycle-2-quotient` 二次上圈的商与归一化 + `ax.choice` 选择公理 → `thm.h2-group-extensions` 二维上同调分类群扩张

**从扩张到上圈。** 由 `prop.cocycle-2-quotient`，二次上圈模去二次上边界计算 $H^2(G,A)$。由 `prop.group-extension-action`，核上的作用由共轭给出。对扩张 $1\to A\xrightarrow{i}E\xrightarrow{\pi}G\to1$，在各非空纤维中用选择公理取截面 $\sigma$，规定 $\sigma(1)=1$。由正合性，存在唯一的 $c(g,h)$ 使
$$\sigma(g)\sigma(h)=i(c(g,h))\sigma(gh).$$
由 $\sigma(g)i(a)=i(g\cdot a)\sigma(g)$，比较 $\sigma(g)\sigma(h)\sigma(k)$ 的两种括号便得
$$c(g,h)+c(gh,k)=g\cdot c(h,k)+c(g,hk).$$
且 $c(1,g)=c(g,1)=0$，称为归一化。

> 续见 proofs/imp.h2-extensions.2.md
