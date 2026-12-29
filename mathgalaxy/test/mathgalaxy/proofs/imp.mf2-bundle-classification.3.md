# 转移函数与粘合互逆，按覆盖加细得到全部丛的同构类
`imp.mf2-bundle-classification` · 推出 · strong 边 · 根 `../`

`prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `def.vector-bundle` 向量丛 + `def.transition-function` 转移函数 → `thm.bundle-classification` 丛的分类

异纤维的点由底空间的不交开集分开，同纤维的点可在同一乘积开集内分开。底空间第二可数，故可取可数子覆盖，对应乘积开集各取可数基，合并即为总空间的可数基。由原丛转移函数重新粘合时，$\Phi_\alpha^{-1}$ 在等价点上取同一值，诱导到原丛的光滑丛同构。

**换基与同构。** 丛同构在两边的平凡化下写为 $(p,v)\mapsto(p,h_\alpha(p)v)$。重叠上一致恰好要求 $h_\alpha g_{\alpha\beta}=g^\prime_{\alpha\beta}h_\beta$。反之此式保证局部同构和它们的逆分别粘合成整体映射，故得到固定覆盖的双射。

> 续见 proofs/imp.mf2-bundle-classification.4.md
