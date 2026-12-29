# 由截面比较上圈，并由上圈恢复扩张
`imp.h2-extensions` · 推出 · strong 边 · 根 `../`

`def.group-extension` 阿贝尔核群扩张 + `prop.group-extension-action` 阿贝尔核的共轭作用 + `def.cocycle-2` 二维上圈与上边界 + `prop.cocycle-2-quotient` 二次上圈的商与归一化 + `ax.choice` 选择公理 → `thm.h2-group-extensions` 二维上同调分类群扩张

**归一化上圈给出群。** 设 $d=0$。题中乘法的结合律正是上圈恒等式，单位元是 $(0,1)$。元素 $(a,g)$ 有右逆
$$\bigl(-g^{-1}\cdot(a+c(g,g^{-1})),g^{-1}\bigr).$$
每个元素都有右逆便是群，因为 $xy=yz=1$ 蕴含 $x=x(yz)=(xy)z=z$。第二投影满，核由 $a\mapsto(a,1)$ 识别为 $A$，且 $(0,g)(a,1)=(g\cdot a,1)(0,g)$，故诱导给定作用。由上面的 $T_u$，一般上圈也给出扩张，且同类上圈给出等价扩张。

> 续见 proofs/imp.h2-extensions.5.md
