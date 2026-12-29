# 用开闭集和保单位特征双向求值
`imp.boolean-stone` · 推出 · strong 边 · 根 `../`

`prop.boolean-ring-laws` 布尔环的加法与交换律 + `def.stone-space` Stone 空间 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `thm.boolean-stone` 布尔环与 Stone 空间反等价

**自然性。** 对保单位同态 $f:B\to C$，预合成映射将 $D_B(b)$ 的逆像取成 $D_C(f(b))$，故连续，且环侧同构自然。对连续映射 $h:S\to T$，取逆像保持开闭集、对称差、交和全集。等式 $1_{h^{-1}(U)}(s)=1_U(h(s))$ 给出空间侧自然性。这两组自然同构给出反等价。
