# 按有限子集的大小递归选取相容余锥
`imp.filtered-directed` · 推出 · strong 边 · 根 `../`

`prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `def.cofinal-functor` 共尾函子 + `thm.cofinal-colimit` 共尾函子不改变余极限 + `ax.choice` 选择公理 → `prop.filtered-directed` 滤过范畴可换成有向集

律，等号取恒等。
对 $i\in I$，含 $1_i$ 的阶段给出 $i\to u(A)$。给定 $f:i\to u(B)$、$g:i\to u(C)$，在不交并中取一个新的自然数标记，再取严格包含 $B,C$ 且含 $f,g$ 的阶段 $A$。两映射沿过渡态射的复合都等于 $i$ 的锥腿，故在 $i\downarrow u$ 中有共同目标。于是 $u$ 共尾，应用共尾余极限定理。
