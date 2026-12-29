# 弱拓扑　`def.weak-topology`　·　说明
根 `../`

在 $a\in E$ 处，基本邻域由有限个条件 $|\varphi_j(x-a)|<\varepsilon_j$ 同时给出，其中 $\varphi_j\in E^*$，$\varepsilon_j>0$。这正是把原点处的半范数条件平移到 $a$。

范数收敛蕴含弱收敛，反之一般不成立。例如在 $\ell^2$ 中，每个平方可和序列的坐标都趋于零，由 `thm.riesz-hilbert` 的内积表示可知标准基 $e_n\rightharpoonup0$，但 $\|e_n\|=1$。

弱拓扑的第一可数性见 `prop.weak-first-countable`。自反空间闭单位球的弱紧性见 `prop.reflexive-weak-compact`。
