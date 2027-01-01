# 逐项使用有限自由模的求值配对
`imp.character-ext-tor` · 推出 · strong 边 · 根 `../`

`thm.ext-balanced` 扩展群的双边算法 + `prop.tor-balanced` 挠积的双边算法 + `prop.qz-divisible-injective` 有理数模整数群可除且内射 + `cor.noetherian-finite-sum` Noether 模的有限直和 + `prop.noetherian-module-equivalences` Noether 模的等价刻画 + `def.noetherian-module` Noether 模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `prop.character-ext-tor` 有限自由消解与特征对偶

左 Noether 条件即正则左模 ${}_RR$ 为 `def.noetherian-module`。若 $L$ 有限生成，可用有限自由模满射到它。由 `cor.noetherian-finite-sum`，该自由模是 Noether 模，故由 `prop.noetherian-module-equivalences` 知核有限生成。继续对核重复此步即可。
