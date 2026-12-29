# 把锥沿伴随双射转置
`imp.right-adjoint-limits` · 推出 · strong 边 · 根 `../`

`prop.adjunction-naturality` 伴随双射的自然性 + `prop.limit-cone-unique` 极限锥之间的唯一同构 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.limit` 极限/余极限 → `thm.right-adjoint-preserves-limits` 伴随保极限与余极限

第二个是 $L$ 的泛性质，第三个是对每个 $i$ 用伴随同构 $\operatorname{Hom}(F(X), D(i)) \cong \operatorname{Hom}(X, GD(i))$（它保持锥的相容性，因为对 $D$ 的态射 $D(a) : D(i)\to D(j)$，$\varphi(D(a)\circ k)=G(D(a))\circ\varphi(k)$，此处变量代表从左伴随的值到该箭头起点的任意态射，等式同样由自然性得到）。

> 续见 proofs/imp.right-adjoint-limits.5.md
