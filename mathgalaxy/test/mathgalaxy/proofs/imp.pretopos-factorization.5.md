# 对核对取商，再由核对比较两个分解
`imp.pretopos-factorization` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 + `def.effective-equivalence` 有效等价关系 + `def.image` 像 / 余像 + `lem.kernel-pair-quotient-mono` 核对商的单态射引理 + `prop.regular-epi-kernel-pair` 正则满态射的核对刻画 → `prop.pretopos-factorization` 满-单分解

**严格性。** $(\pi,l)$ 是满-单分解，所以 $\operatorname{im} f=\overline{X}$。事实上，原态射通过任意单子对象分解时，因该子对象单，分解的第一支仍等化核对，故唯一地通过上述商分解。消去满的商映射可知所得箭头在目标上相容，这就验证了像的最小性。再按 `def.image` 验证余像。设 $f=bq$ 且 $q:X\to Q$ 满。因 $q$ 的核对映入 $R$，$\pi$ 等化这个核对。由第 4 条及 `prop.regular-epi-kernel-pair`，存在唯一 $v:Q\to\overline X$ 使 $vq=\pi$。由 

> 续见 proofs/imp.pretopos-factorization.6.md
