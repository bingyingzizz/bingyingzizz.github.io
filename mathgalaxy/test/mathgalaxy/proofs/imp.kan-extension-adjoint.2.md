# 把 Kan 延拓读作泛箭头
`imp.kan-extension-adjoint` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.universal-arrow` 泛箭头 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `ax.choice` 选择公理 → `prop.kan-extension-adjoint` Kan 延拓与伴随的存在性

若 $p^{-1}$ 有左伴随 $p_{!}$，由 `prop.adjunction-universal-arrows` 的第 1 条，单位的分量 $\eta_F$ 给出泛箭头，所以每个 $F$ 的左 Kan 延拓都存在。反之，设左 Kan 延拓总存在。全体函子 $\mathcal C\to\mathcal D$ 未必组成小集，故在容纳它们及其延拓的较大宇宙中用选择公理，为每个 $F$ 选定一个。若一族延拓已经给定，就直接取用。由同一命题的第 2 条，这些延拓唯一地组成函子 $p_{!}$，使 $\eta$ 自然，并且 $p_{!}\dashv p^{-1}$。

> 续见 proofs/imp.kan-extension-adjoint.3.md
