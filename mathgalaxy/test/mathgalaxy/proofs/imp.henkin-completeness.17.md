# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

取 $\varphi$ 为 $T$ 中的语句，便知 $\mathfrak M$ 是 $T$ 的模型，因而也是 $T_0$ 的模型。

**完成证明。** 可满足的公式集由可靠性必定一致，故一致性与可满足性等价。若 $\Gamma\not\vdash\varphi$，由演绎定理，$\Gamma\cup\{\neg\varphi\}$ 一致，所以它可满足。使它成立的结构和赋值满足 $\Gamma$ 而不满足 $\varphi$，故 $\Gamma\not\models\varphi$。取逆否即得完备性方向。∎
