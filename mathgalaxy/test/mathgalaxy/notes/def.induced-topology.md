# 诱导拓扑　`def.induced-topology`　·　说明
根 `../`

在 `prop.finest-sheaf-topology` 中取所有目标景上的层沿给定函子预复合所得的预层，便得到这里的最细拓扑。连续性未必给出 `def.morphism-of-sites` 中要求的左正合性。例如让终范畴中的唯一对象映到偏序范畴 $0<1$ 的 $0$，后者仅取极大筛覆盖。预复合可以取得任意集合，特别是空集，故空筛不能覆盖，诱导拓扑也只有极大筛覆盖。但由 `prop.continuous-functor-adjoint`，层逆像把终对象送到 $h_0$，它在 $1$ 处取空集，因而不是终对象。
