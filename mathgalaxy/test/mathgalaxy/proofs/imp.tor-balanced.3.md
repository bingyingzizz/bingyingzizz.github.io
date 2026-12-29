# 用两个增广映射比较张量全复形
`imp.tor-balanced` · 推出 · strong 边 · 根 `../`

`prop.tor-welldefined` 挠积的良定义性 + `prop.free-flat` 自由模平坦 + `thm.comparison-theorem` 比较定理 + `thm.long-exact` 长正合列 + `def.bicomplex` 双复形 + `def.total-complex` 总复形 + `prop.tensor-right-exact` 张量函子右正合 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `prop.tor-balanced` 挠积的双边算法

由`thm.comparison-theorem`，模映射可提升至投射消解，增广比较与提升交换。由 `prop.tor-welldefined`，两端的同调映射均与提升选择无关（右端对反环使用同一结论）。两个增广都诱导同构，所以经全复形得到的比较同构自然。固定一侧时选该侧投射消解，其各项平坦，使另一侧短正合列逐项保持正合，再用复形的长正合列即可。

> 续见 proofs/imp.tor-balanced.4.md
