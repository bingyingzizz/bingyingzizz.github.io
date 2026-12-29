# 用反等价交换核与余核并识别闭子群
`imp.pontryagin-strict-exact` · 推出 · strong 边 · 根 `../`

`thm.pontryagin-van-kampen` Pontryagin–van Kampen 对偶 + `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核 + `prop.lc-ab-preabelian` 局部紧阿贝尔群不是阿贝尔范畴 + `def.kernel-cokernel` 核与余核 → `prop.pontryagin-strict-exact` Pontryagin 对偶反转严格正合列

由 `prop.lc-ab-preabelian`，局部紧 Hausdorff 阿贝尔群中的核与余核就是在 Hausdorff 拓扑阿贝尔群中计算的核与余核。故由 `prop.abhaus-strict-exact`，严格短正合列中的 $i$ 是 $q$ 的核，$q$ 是 $i$ 的余核。按 `thm.pontryagin-van-kampen`，反等价给出自然的态射双射，并且把零同态送到零同态。将核的泛性质中的所有箭头反转，就得到对偶箭头的余核泛性质；同理余核变核。例如任意满足 $a\widehat q=0$ 的连续同态 $a:\widehat B\to X$，取其对偶并用双对偶识别，得到 $q\widehat a=0$，故唯一经 $i$ 分解。反转回来，$a$ 唯一经 

> 续见 proofs/imp.pontryagin-strict-exact.2.md
