# 用截面的芽构造开片，再由开片恢复截面
`imp.etale-space-sheaf-equiv` · 推出 · strong 边 · 根 `../`

`def.etale-space` 平展空间 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `prop.stalk-separated` 茎与分离预层 + `thm.sheaf-descent` 层的下降条件 + `thm.giraud` Giraud 定理 + `def.stalk` 茎与芽 → `prop.etale-space-sheaf-equiv` 层与平展空间的等价

**由层构造空间。** 每个芽都有局部代表。若 $s_x=t_x$ 位于 $[U,s]$ 与 $[V,t]$ 的交中，则在某开邻域 $x\in W\subseteq U\cap V$ 上有 $s|_W=t|_W$。所以 $[W,s|_W]$ 包含该芽并落在交中，这就验证了拓扑基判据。投影在 $[U,s]$ 上双射到 $U$，其开子集由更小的同类开片并成，且 $U$ 的每个开子集 $W$ 的逆像在此片中就是 $[W,s|_W]$。因此该限制为同胚。每根纤维与这样的开片至多交于一点，故纤维带离散拓扑。层态射 $a:F\to G$ 逐芽送 $s_x$ 到 $a_U(s)_x$，因与限制相容而良定义，在开片上对应 $U$ 的恒等映射，故连续。逐芽运算保持恒等和

> 续见 proofs/imp.etale-space-sheaf-equiv.2.md
