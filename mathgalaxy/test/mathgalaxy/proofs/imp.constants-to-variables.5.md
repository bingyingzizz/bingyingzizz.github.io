# 先避开重名变元，再把整个推导中的常元换回
`imp.constants-to-variables` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.substitution` 代入 → `lem.constants-to-variables` 新常元换为变元

$\Gamma$ 和 $\varphi$ 不含 $C$ 中的常元。因此各前提由 $\gamma_i^c$ 恢复为 $\gamma_i$，结论由 $\varphi^c$ 恢复为 $\varphi$，至多相差约束变元改名。故 $\Gamma\vdash_{\mathcal L}\varphi$。

**第 1 条。** 若 $\Gamma^c$ 不一致，由命题重言式，它推出 $\mathcal L\cup C$ 的每个公式。取 $\mathcal L$ 的语句 $\chi=\forall v\,(v=v)$，则 $\chi^c=\chi$。$\Gamma^c$ 推出 $\chi$ 和 $\neg\chi$，由已证结论 $\Gamma$ 也推出两者，故 $\Gamma$ 不一致。

**第 2 条。** 取 $V=\{x\}$ 和 $c_x=c$。因为 $x$ 不在 $\Gamma$ 的公式中自由出现，$\Gamma^c=\Gamma$，且 $\varphi^c=\varphi[c/x]$。已证结论给出 $\Gamma\vdash_{\mathcal L}\varphi$。$x$ 不在所用前提中自由出现，用推广规则得到 $\Gamma\vdash_{\mathcal L}\forall x\,\varphi$。∎
