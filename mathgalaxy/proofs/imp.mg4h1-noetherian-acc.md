# Noether 环的升链判据
`imp.mg4h1-noetherian-acc` · 推出 · strong 边 · 根 `../`

`def.noetherian-ring` Noether 环 → `prop.noetherian-acc` Noether 环的升链判据

若所有理想有限生成，对升链 $I_1\subseteq I_2\subseteq\cdots$，并集 $I$ 是理想。其有限生成元都位于某个共同的 $I_N$ 中，故 $I=I_N$，以后稳定。反之若有非有限生成理想 $I$，从 $I_0=(0)$ 开始递归取 $x_n\in I\setminus I_{n-1}$ 并令 $I_n=I_{n-1}+(x_n)$。每个 $I_n$ 有限生成而不等于 $I$，得到严格升链，矛盾。
