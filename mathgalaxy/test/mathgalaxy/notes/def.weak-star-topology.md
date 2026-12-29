# 弱*拓扑　`def.weak-star-topology`　·　说明
根 `../`

在 $f\in E^*$ 处，基本邻域由有限个条件 $|(g-f)(x_j)|<\varepsilon_j$ 同时给出，其中 $x_j\in E$，$\varepsilon_j>0$。它们是原点处相应半范数条件的平移。

逐点收敛的有限测试判据见 `prop.weak-star-net`。弱星拓扑 $\sigma(E^*,E)$ 只用来自 $E$ 的求值泛函，而弱拓扑 $\sigma(E^*,E^{**})$ 使用整个双对偶。若 $E$ 自反，按 `def.reflexive-space`，双对偶的每个元素都是某个向量给出的求值泛函，故二者重合。

对偶闭单位球的弱星紧性见 `thm.banach-alaoglu`，$E$ 可分时该球在相对弱星拓扑下的可度量性和序列紧性见 `prop.weak-star-ball-metric`。整个 $E^*$ 的条件见 `prop.weak-star-metrizable`。一般紧性本身不保证序列紧性。

`thm.goldstine` 涉及再取一次对偶。$B_E$ 在自然嵌入下的像在 $B_{E^{**}}$ 中关于 $\sigma(E^{**},E^*)$ 稠密。
