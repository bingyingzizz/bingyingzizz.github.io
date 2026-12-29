# 由单模中的向量转到极大左理想，再用可逆性换边
`imp.jacobson-maximal` · 推出 · strong 边 · 根 `../`

`def.jacobson-radical` Jacobson 根 + `prop.annihilator-two-sided` 零化子是双边理想 + `lem.zorn` Zorn 引理 + `def.simple-module` 单模 + `def.opposite-ring` 反环 → `prop.jacobson-maximal` Jacobson 根的左右极大理想刻画

**左侧。** 由零化子是双边理想可知，所有单左模的零化子之交 $J(A)$ 也是双边理想。给定单左模 $V$ 和 $v\ne0$，映射 $a\mapsto av$ 的像是含 $v$ 的子模，故满射。其核 $L$ 是极大左理想，因为严格包含 $L$ 的左理想映到非零子模，即整个 $V$，又包含核，故等于 $A$。反过来，若 $L$ 是极大左理想，则 $A/L$ 的子模的原像只能是 $L$ 或 $A$。所以这是单左模，且 $1+L$ 的零化子是 $L$。对所有非零向量取交就得到左侧的描述。

> 续见 proofs/imp.jacobson-maximal.2.md
