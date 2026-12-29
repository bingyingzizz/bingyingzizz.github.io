# 在逗号范畴上取极限，造出泛箭头
`imp.saft` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.universal-arrow` 泛箭头 + `def.preserves-limit` 保极限的函子 + `def.final-initial` 终对象 / 始对象 + `def.limit` 极限/余极限 + `def.comma-category` 逗号范畴 → `thm.saft` 伴随函子定理

$$F(X):=\varprojlim_{(Y,f)\in(X\downarrow G)}Y,\qquad \pi_{(Y,f)}:F(X)\to Y.$$

投影满足：对 $(X\downarrow G)$ 的态射 $v : (Y,f)\to(Y',f')$ 有 $v\circ\pi_{(Y,f)}=\pi_{(Y',f')}$。

> 续见 proofs/imp.saft.5.md
