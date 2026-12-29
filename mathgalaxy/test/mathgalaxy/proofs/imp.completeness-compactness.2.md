# 证明只用有限多个前提
`imp.completeness-compactness` · 推出 · strong 边 · 根 `../`

`thm.completeness-first-order` 完备性定理 + `thm.soundness-first-order` 可靠性定理 + `def.provability` 可证明性 → `thm.compactness` 紧致性定理

反过来，从可满足性形式也能推出语义后承形式。若 $\Gamma\models\varphi$，则 $\Gamma\cup\{\neg\varphi\}$ 不可满足。取它的一个不可满足的有限子集，去掉其中可能出现的 $\neg\varphi$，记余下部分为 $\Gamma_0$。凡使 $\Gamma_0$ 全部成立的结构和赋值都不能使 $\neg\varphi$ 成立，故 $\Gamma_0\models\varphi$。两种形式等价。∎
