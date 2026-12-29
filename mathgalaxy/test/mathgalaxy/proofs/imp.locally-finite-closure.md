# 在一个邻域内化成有限并
`imp.locally-finite-closure` · 推出 · strong 边 · 根 `../`

`def.locally-finite-family` 局部有限族 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.locally-finite-closure` 局部有限族的闭包公式

开集与 $\overline{A_i}$ 相交当且仅当它与 $A_i$ 相交，所以原来的开邻域也见证闭包族局部有限。等式右侧含于左侧由闭包的单调性得到。反之，若 $x$ 不在右侧，取只遇到有限多个 $A_i$ 的开邻域，从中去掉它遇到且指标属于 $J$ 的各项的闭包。剩下的仍是 $x$ 的开邻域，且与 $\bigcup_{i\in J}A_i$ 不交，故 $x$ 不在左侧。每项闭时公式便给出并的闭性。
