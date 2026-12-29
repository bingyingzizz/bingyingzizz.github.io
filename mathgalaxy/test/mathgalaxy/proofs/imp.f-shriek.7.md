# 由有限仿射覆盖计算相对推前并构造右伴随
`imp.f-shriek` · 推出 · strong 边 · 根 `../`

`prop.open-immersion-shriek` adic 开浸入的紧支撑推前 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `thm.adic-gluing` 导出范畴的粘合 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.analytic-base-change` 解析环的标量延拓 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.discrete-adic-rational-open` 离散有理开集 → `thm.f-shriek-existence` 紧支撑推前的存在性

的基变换映射也为等价。这里用的是拉回交换方块的伴随变换，因而与复合相容，且公式由伴随刻画，不依赖覆盖。任意 $Y$ 上按所有仿射开集下降即可得到全局 $g_*$：局部值由上述相容性粘合，局部映射空间的伴随等价取极限给全局伴随。交即使不拟紧也由其中所有仿射开集覆盖，此处不需要对基底

> 续见 proofs/imp.f-shriek.8.md
