# 由单模中的向量转到极大左理想，再用可逆性换边
`imp.jacobson-maximal` · 推出 · strong 边 · 根 `../`

`def.jacobson-radical` Jacobson 根 + `prop.annihilator-two-sided` 零化子是双边理想 + `lem.zorn` Zorn 引理 + `def.simple-module` 单模 + `def.opposite-ring` 反环 → `prop.jacobson-maximal` Jacobson 根的左右极大理想刻画

**右侧。** 若极大右理想 $M$ 不含 $x\in J(A)$，则 $M+xA=A$。写 $1=m+xa$，其中 $m$ 属于 $M$。因 $J(A)$ 是双边理想，$xa$ 也属于 $J(A)$，故由上一步知 $m=1-xa$ 可逆，与 $M$ 为真右理想矛盾。故所有极大左理想的交包含于所有极大右理想的交。在反环 $A^{\mathrm{op}}$ 中，左理想恰是 $A$ 的右理想，右理想恰是 $A$ 的左理想，且包含关系不变。对反环应用刚得到的包含关系，即得反向包含。

> 结论：$J(A)$ 是双边理想，且 $J(A)=\bigcap L=\bigcap M$，其中 $L$ 取遍极大左理想，$M$ 取遍极大右理想。
