# 应用子群判据
`imp.centralizer-subgroup` · 推出 · strong 边 · 根 `../`

`def.centralizer` 中心化子 + `prop.subgroup-test` 子群判据 → `prop.centralizer-subgroup` 中心化子是子群

单位元属于中心化子。若 $a,b\in C_G(S)$，则对每个 $s\in S$，由 $bs=sb$ 得 $b^{-1}s=sb^{-1}$，于是 $ab^{-1}s=asb^{-1}=sab^{-1}$。故 $ab^{-1}\in C_G(S)$。由子群判据可知中心化子是子群。

> 对群 $G$ 的任意子集 $S$，有 $C_G(S)\le G$。
