# 比较固定元素与固定子群
`imp.galois-correspondence-lattice` · 推出 · strong 边 · 根 `../`

`thm.galois-correspondence` Galois 基本定理 + `prop.fixed-field-order` 不动域与子群包含反向 + `def.compositum` 复合域 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 → `prop.galois-correspondence-lattice` Galois 对应下的合成与交

记 $J=\langle H_1,H_2\rangle$ 为 $H_1\cup H_2$ 生成的子群。由生成子群的最小性，$J$ 是同时包含 $H_1,H_2$ 的最小子群。由有限 Galois 对应的反序性，交域 $E_1\cap E_2$ 对应的子群同时包含 $H_1,H_2$。因此它包含 $J$。反过来，$J$ 同时包含二者，故其不动域包含于 $E_1\cap E_2$，再由反序性知 $J$ 包含交域对应的子群。因此交域对应的子群恰为 $J$，且 $K^J=E_1\cap E_2$。
