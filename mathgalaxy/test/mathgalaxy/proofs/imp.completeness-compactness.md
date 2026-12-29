# 证明只用有限多个前提
`imp.completeness-compactness` · 推出 · strong 边 · 根 `../`

`thm.completeness-first-order` 完备性定理 + `thm.soundness-first-order` 可靠性定理 + `def.provability` 可证明性 → `thm.compactness` 紧致性定理

设 $\Gamma\models\varphi$。由完备性，存在从 $\Gamma$ 到 $\varphi$ 的推导。推导只有有限多行，所以末行依赖的前提组成有限子集 $\Gamma_0\subseteq\Gamma$。原推导可能还有末行没有用到的行，其中引用的前提不一定属于 $\Gamma_0$。删去这些行，只保留从末行按规则回溯到的各行，便得到只引用 $\Gamma_0$ 中前提的推导。故 $\Gamma_0\vdash\varphi$，由可靠性知 $\Gamma_0\models\varphi$。

若 $\Gamma$ 不可满足，它就语义蕴含恒假的语句 $\neg\forall x\,(x=x)$，所以某个有限子集也语义蕴含该语句，因而不可满足。取逆否即得可满足性形式。

> 续见 proofs/imp.completeness-compactness.2.md
