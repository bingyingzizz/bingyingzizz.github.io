# 由截面比较上圈，并由上圈恢复扩张
`imp.h2-extensions` · 推出 · strong 边 · 根 `../`

`def.group-extension` 阿贝尔核群扩张 + `prop.group-extension-action` 阿贝尔核的共轭作用 + `def.cocycle-2` 二维上圈与上边界 + `prop.cocycle-2-quotient` 二次上圈的商与归一化 + `ax.choice` 选择公理 → `thm.h2-group-extensions` 二维上同调分类群扩张

**归一化与坐标变换。** 任取上圈 $c$，记 $d=c(1,1)$。将 $(1,1,g)$、$(g,1,1)$ 分别代入上圈恒等式，得 $c(1,g)=d$、$c(g,1)=g\cdot d$。取常值上链 $u(g)=-d$，则 $c'=c+\delta u$ 已归一化。对任意 $u$，映射
$$T_u:E_c\to E_{c+\delta u},\qquad (a,g)\mapsto(a-u(g),g)$$
都是保持题中乘法的双射。事实上两个像相乘的第一分量为 $a+g\cdot b+c(g,h)-u(gh)$，恰为乘积的像的第一分量。它保持投影，并将 $(a-d,1)$ 送到 $(a-d-u(1),1)$，与新上圈在 $(1,1)$ 的值 $d+u(1)$ 相符。

> 续见 proofs/imp.h2-extensions.4.md
