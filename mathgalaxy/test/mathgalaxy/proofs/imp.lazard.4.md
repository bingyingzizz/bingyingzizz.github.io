# 消去有限关系并构造有向的有限自由模系统
`imp.lazard` · 推出 · strong 边 · 根 `../`

`def.flat-module` 平坦模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `def.filtered-category` 滤过范畴 + `prop.filtered-exact` 滤过余极限正合 + `prop.free-flat` 自由模平坦 + `ax.choice` 选择公理 → `thm.lazard` 平坦模的结构定理

因此若有限呈现右模 $P$ 有生成元 $p_i$ 和关系 $\sum_i p_i a_{ij}=0$，任意 $\varphi:P\to F$ 都经有限自由右模分解。将上式用于 $y_i=\varphi(p_i)$，令 $p_i\mapsto\sum_\ell e_\ell b_{\ell i}$，再令 $e_\ell\mapsto z_\ell$。第一步因 $\sum_i b_{\ell i}a_{ij}=0$ 而尊重所有关系，复合即 $\varphi$。

> 续见 proofs/imp.lazard.5.md
