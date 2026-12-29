# 边缘算子　`def.simplicial-boundary`　·　说明
根 `../`

有向线段的边缘是终点减起点，即 $\partial_1[v_0,v_1]=[v_1]-[v_0]$。三角形的边缘为

$$\partial_2[v_0,v_1,v_2]=[v_1,v_2]-[v_0,v_2]+[v_0,v_1].$$

中间一项的负号使三条有向边首尾相接。再取一次边缘，每个顶点的两个系数恰好抵消；一般的消去公式见 `prop.simplicial-boundary-square`。
