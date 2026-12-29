# 逐项使用有限自由模的求值配对
`imp.character-ext-tor` · 推出 · strong 边 · 根 `../`

`thm.ext-balanced` 扩展群的双边算法 + `prop.tor-balanced` 挠积的双边算法 + `prop.qz-divisible-injective` 有理数模整数群可除且内射 + `cor.noetherian-finite-sum` Noether 模的有限直和 + `prop.noetherian-module-equivalences` Noether 模的等价刻画 + `def.noetherian-module` Noether 模 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `prop.character-ext-tor` 有限自由消解与特征对偶

取 $L$ 的逐项有限自由消解 $P$。由 `prop.balanced-tensor-universal`，配对 $\chi\otimes x\mapsto[f\mapsto\chi(f(x))]$ 给出 $M^+\otimes_R P_i\to\operatorname{Hom}_R(P_i,M)^+$，因为 $\chi(rf(x))=\chi(f(rx))$。这里右作用定义为 $(\chi r)(m)=\chi(rm)$。配对与自由模映射的代入及系数模映射的后合成相容，故自然且与微分交换。取有限基时两端都识别为同一有限份 $M^+$ 的直和，映射是恒等。由 `prop.qz-divisible-injective`，特征标的值域是内射群，故特征对偶

> 续见 proofs/imp.character-ext-tor.2.md
