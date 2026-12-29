# 张量函子右正合　`prop.tensor-right-exact`　·　说明
根 `../`

右端的正合性总是成立，缺的只可能是左端的单射性；「平坦」说的正是这一点。$R$ 不假定交换，所以 $M \otimes_{R} N$ 只是阿贝尔群。

左端确实会丢：$0 \to \mathbb{Z} \xrightarrow{\ 2\ } \mathbb{Z} \to \mathbb{Z}/2 \to 0$ 张量 $\mathbb{Z}/2$ 后，第一个映射变为零。

丢掉的部分由 $\operatorname{Tor}_{1}^{R}(M_{2}, N) \to M_{1} \otimes_{R} N$ 的**像**量度；它未必是整个 $\operatorname{Tor}_{1}$（分裂列上连接映射为零）。
