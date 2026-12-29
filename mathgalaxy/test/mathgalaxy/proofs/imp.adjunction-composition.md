# 依次使用两个自然双射
`imp.adjunction-composition` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 → `prop.adjunction-composition` 伴随的复合

对 $X\in\mathcal C$ 与 $Z\in\mathcal E$，先用第二对伴随，再用第一对，得到
$$\operatorname{Hom}_{\mathcal E}(F_2F_1X,Z)\cong\operatorname{Hom}_{\mathcal D}(F_1X,G_2Z)\cong\operatorname{Hom}_{\mathcal C}(X,G_1G_2Z).$$
每一步都与两端态射诱导的映射交换，复合仍自然。这正给出所求伴随。∎
