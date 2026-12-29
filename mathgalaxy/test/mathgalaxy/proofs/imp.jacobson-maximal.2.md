# 由单模中的向量转到极大左理想，再用可逆性换边
`imp.jacobson-maximal` · 推出 · strong 边 · 根 `../`

`def.jacobson-radical` Jacobson 根 + `prop.annihilator-two-sided` 零化子是双边理想 + `lem.zorn` Zorn 引理 + `def.simple-module` 单模 + `def.opposite-ring` 反环 → `prop.jacobson-maximal` Jacobson 根的左右极大理想刻画

**可逆性。** 每个真左理想都包含在极大左理想中，因为真左理想链的并仍不含 $1$，可用 Zorn 引理。若 $x\in J(A)$，则 $A(1-x)=A$，否则某个极大左理想同时含 $1-x$ 和 $x$。取 $b(1-x)=1$，则 $b=1+bx$ 且 $-bx\in J(A)$。再用刚证的结论，$b$ 也有左逆。它还有右逆 $1-x$，故左右逆相同，$1-x$ 可逆。

> 续见 proofs/imp.jacobson-maximal.3.md
