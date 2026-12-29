# 一点紧化　`def.one-point-compactification`　·　说明
根 `../`

这两类集合构成拓扑，所得空间紧，且 $X$ 是其中的稠密子空间，所以 $X^\ast$ 确为 $X$ 的紧化。证明和 Hausdorff 判据见 `prop.one-point-hausdorff`。当 $X$ 局部紧且 Hausdorff 时，它是最小的 Hausdorff 紧化，见 `prop.compactification-extremes`。

**为什么要求非紧。** 若 $X$ 本身紧，同样的构造仍得到紧空间。但此时可取 $K=X$，故 $\{\infty\}$ 是开集，新增点孤立，$X$ 在 $X^\ast$ 中不稠密。`def.compactification` 要求像稠密，因此这样得到的 $X^\ast$ 不是 $X$ 的紧化。
