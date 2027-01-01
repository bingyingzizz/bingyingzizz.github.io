# 按是否有实数上界分类，再反序得到下确界
`imp.extended-real-complete-order` · 推出 · strong 边 · 根 `../`

`def.extended-real` 扩充实数 [−∞,+∞] + `def.bound` 界与确界 + `thm.real-ordered-field` ℝ 是完备有序域 → `prop.extended-real-complete-order` 扩充实数的确界完备性

若 $S$ 没有实数上界，则它在扩充实数中唯一的上界是 $+\infty$，故 $\sup S=+\infty$。若 $S$ 有实数上界且含有实数，则它不含 $+\infty$，并且 $S\cap\mathbb R$ 是非空、有上界的实数集合。由 `thm.real-ordered-field` 的确界原理，$u=\sup_{\mathbb R}(S\cap\mathbb R)$ 存在；可能存在的 $-\infty$ 不影响上界，故 $u$ 也是 $S$ 在扩充实数中的上确界。其余情形是 $S\subseteq\{-\infty\}$，此时 $-\infty$ 是最小的上界，包括 $S=\emptyset$。下确界由

> 续见 proofs/imp.extended-real-complete-order.2.md
