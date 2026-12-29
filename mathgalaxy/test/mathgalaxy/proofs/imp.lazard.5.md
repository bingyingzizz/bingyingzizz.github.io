# 消去有限关系并构造有向的有限自由模系统
`imp.lazard` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-flat` 自由模平坦 + `ax.choice` 选择公理 → `thm.lazard` 平坦模的结构定理

**滤过系统。** 取小范畴 $\mathcal C$，对象是 $R^n\to F$（有限秩自由右模，允许零），箭头是使到 $F$ 的三角形交换的右线性映射。它非空，两对象由直和上两映射的和合并。对平行箭头 $u,v:R^m\to R^n$，目标的结构映射经过有限呈现模 $\operatorname{coker}(u-v)$。再用分解性质经有限自由模分解，便得到余等化 $u,v$ 的后续箭头。由`def.filtered-category`，$\mathcal C$ 滤过。各结构映射给出的 $\varinjlim_{\mathcal C}R^n\to F$ 满，因为每个元素都由秩一模给出。若代表元 $x\in R^n$ 映为零，结构映射经 $R^n/xR$ 分解，再经有限自由模分解，故 $x$ 在后续阶段为

> 续见 proofs/imp.lazard.6.md
