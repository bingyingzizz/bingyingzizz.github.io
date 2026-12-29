# 给基的指标取良序，按最大支撑指标选取基元
`imp.pid-free-submodule` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `def.free-module` 自由模 + `prop.module-kernel-image` 核与像的子模性质 + `thm.wellordering` 良序定理 + `ax.choice` 选择公理 → `thm.pid-free-submodule` 主理想整环上自由模的子模自由

**生成。** 记 $K'$ 为全部 $k_i$ 生成的子模。假设 $K'\ne K$。零属于 $K'$，所以 $K\setminus K'$ 中的元素都非零。非零元素只有有限个非零系数，因而有最大的支撑指标。由良序的最小元性质，可取 $x\in K\setminus K'$，使它的最大支撑指标 $i$ 在这些元素中最小。

> 续见 proofs/imp.pid-free-submodule.6.md
