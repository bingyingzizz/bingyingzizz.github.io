# 用两个增广映射比较张量全复形
`imp.tor-balanced` · 推出 · strong 边 · 根 `../`

`prop.tor-welldefined` 挠积的良定义性 + `prop.free-flat` 自由模平坦 + `thm.comparison-theorem` 比较定理 + `thm.long-exact` 长正合列 + `def.bicomplex` 双复形 + `def.total-complex` 总复形 + `prop.tensor-right-exact` 张量函子右正合 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `prop.tor-balanced` 挠积的双边算法

**零次比较。** 删除消解集中在非负次，故负次同调为零。记 $K=\operatorname{im}d_1$。由 `prop.tensor-right-exact`，对短正合列 $0\to K\to P_0\to M\to0$ 张量 $N$ 后，$P_0\otimes_R N\to M\otimes_R N$ 是 $K\otimes_R N\to P_0\otimes_R N$ 的余核；又 $P_1\to K$ 满，张量后仍满，故它也是 $d_1\otimes1$ 的余核，故零次同调自然同构于 $M\otimes_R N$。具体地，按 `prop.balanced-tensor-universal`，逆映射由 $(m,n)\mapsto [p\otimes n]$ 诱导，其中 $p$ 是 $m$ 的任一提升。更换提升只相差边界，分别选用提升的和及右乘标量作提升，

> 续见 proofs/imp.tor-balanced.5.md
