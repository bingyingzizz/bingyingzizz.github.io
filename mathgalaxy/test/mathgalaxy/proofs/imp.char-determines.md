# 用不可约分量上的坐标投影读出重数
`imp.char-determines` · 推出 · strong 边 · 根 `../`

`prop.algebra-character-laws` 代数特征标的同构不变性与可加性 + `prop.partition-of-unity` 不可约表示的坐标投影 + `def.semisimple-representation` 半单表示 → `thm.character-determines-semisimple` 特征标决定半单表示

由代数特征标的同构不变性，同构表示有相同特征标。反之，设 $V_1,\ldots,V_s$ 是在 $W_1$ 或 $W_2$ 中出现的全部不可约分量（按同构类取代表，它们都是含幺表示，因为是含幺表示的子表示），写 $W_k\cong\bigoplus_i n_i^{(k)}V_i$。由不可约表示的坐标投影命题，取元素 $a_i\in A$。它在与该指标对应的每份不可约分量上作用为恒等，在其余各分量上作用为零。按分块求迹，在 $F$ 中有
$$\chi_{W_k}(a_i)=n_i^{(k)}\dim V_i.$$
若 $\chi_{W_1}=\chi_{W_2}$，因 $\operatorname{char}F=0$ 且 

> 续见 proofs/imp.char-determines.2.md
