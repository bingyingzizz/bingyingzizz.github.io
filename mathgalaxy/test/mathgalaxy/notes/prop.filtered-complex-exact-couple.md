# 过滤复形给出正合偶　`prop.filtered-complex-exact-couple`　·　说明
根 `../`

**两条路给出同一个谱序列。** 一条是直接对过滤复形定义各页（见 `thm.filtered-complex-spectral`），另一条是把长正合列打包成正合偶，让导出机制自动生成各页（见 `thm.exact-couple-spectral`）。两边第一页都是 $H^{p+q}(\operatorname{Gr}^{p}K)$，第一微分都是连接同态再落到关联分次。

**挑好算的那条走。** 双复形通常用直接构造（见 `prop.bicomplex-spectral`）；没有现成过滤复形的场合则可从正合偶出发。

过滤在每个次数上两侧有界，是这里保证收敛到 $\operatorname{Gr}^{p}H^{p+q}(K)$ 的充分条件（不是必要条件）；仅仅各格的页稳定并不够，反例见 `prop.induced-cohomology-filtration`。
