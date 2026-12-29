# 按有限子集的大小递归选取相容余锥
`imp.filtered-directed` · 推出 · strong 边 · 根 `../`

`prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `def.cofinal-functor` 共尾函子 + `thm.cofinal-colimit` 共尾函子不改变余极限 + `ax.choice` 选择公理 → `prop.filtered-directed` 滤过范畴可换成有向集

令 $J$ 为 $\operatorname{Mor}(I)\sqcup\mathbb N$ 的全体有限子集，按包含排序；并集给出共同上界，自然数用来保证总能严格扩大。
按 $|A|$ 递归。取有限有向图（无须对复合封闭），顶点为 $A$ 中各态射的端点及已选的 $u(B)$（$B\subset A$），同一对象只列一次。箭头为 $A$ 中的态射及所有已选的 $u(B)\to u(C)$（$B\subset C\subset A$）。由 `prop.filtered-finite-cocones`，它有相容余锥。由于原范畴小，所有这类有限图构成集合，可预先用选择公理为每个图固定一个相容余锥。为本层各 $A$ 取所固定的余锥，顶点记 $u(A)$；从 $u(B)$ 出发的锥腿即过渡态射。余锥相容性保证三重包含的复合

> 续见 proofs/imp.filtered-directed.2.md
