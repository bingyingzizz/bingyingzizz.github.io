# 用反等价交换核与余核并识别闭子群
`imp.pontryagin-strict-exact` · 推出 · strong 边 · 根 `../`

`thm.pontryagin-van-kampen` Pontryagin–van Kampen 对偶 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `prop.lc-ab-preabelian` 局部紧阿贝尔群不是阿贝尔范畴 + `def.kernel-cokernel` 核与余核 → `prop.pontryagin-strict-exact` Pontryagin 对偶反转严格正合列

$\widehat i$ 分解。其他方向同理。因此 $\widehat i$ 是 $\widehat q$ 的余核，$\widehat q$ 是 $\widehat i$ 的核，再用严格正合判据得对偶列严格正合。
由闭子群的商群拓扑，$0\to H\to B\to B/H\to0$ 严格正合。对偶列中的限制映射开而满，核恰是在 $H$ 上取值 $1$ 的特征标；商映射的对偶同胚到此核，且限制诱导商群同构。再对偶，$H^\perp$ 的零化子是使 $\widehat{B/H}$ 上全部特征标取值 $1$ 的双对偶元素，正是双对偶商箭头的核。自然求值识别该箭头与原商映射，所以其核就是 $H$。
