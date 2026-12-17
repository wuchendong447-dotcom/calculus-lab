/* Specific subheadings for the standard course blocks. */
window.CALC_HEADS={
  "limits/ideas": [
    "定义域与函数图像",
    "用竖线检查是否为函数"
  ],
  "limits/methods": [
    "收敛的量词次序",
    "把绝对误差画成水平带"
  ],
  "limits/connections": [
    "极限不使用 f(a)",
    "为什么左右两侧必须趋于同一个值"
  ],
  "continuity/ideas": [
    "点连续的三个条件",
    "一眼辨认空洞、跳跃与竖直渐近线"
  ],
  "continuity/methods": [
    "连续性如何经过四则和复合保留",
    "接缝为什么要单独检查"
  ],
  "continuity/connections": [
    "介值和最值解决不同问题",
    "从图像穿过水平线，到把根夹住"
  ],
  "derivatives/ideas": [
    "用差商定义导数",
    "固定一点，移动另一个点"
  ],
  "derivatives/methods": [
    "乘积、商和复合的求导规则",
    "链式法则为什么要乘内层导数"
  ],
  "derivatives/connections": [
    "线性近似与隐函数导数",
    "区分微分与实际增量"
  ],
  "derivatives/elementary": [
    "指数、对数与三角函数",
    "反三角函数与对数求导"
  ],
  "mvt/ideas": [
    "三个中值定理各自需要什么条件",
    "从平均斜率找到同斜率的切线"
  ],
  "mvt/methods": [
    "只对满足条件的商用洛必达法则",
    "什么时候应先化简"
  ],
  "mvt/connections": [
    "单调、凹凸与闭区间最值",
    "比较候选点，而不是只解导数为零"
  ],
  "mvt/newton": [
    "用切线的零点更新近似值",
    "同时检查步长和残差"
  ],
  "mvt/elasticity": [
    "弹性是百分比变化之比",
    "需求弹性如何决定收入的变化方向"
  ],
  "taylor/ideas": [
    "让多项式匹配各阶导数",
    "阶数增加不代表处处更准"
  ],
  "taylor/methods": [
    "用高一阶导数控制余项",
    "先选区间，再估计导数上界"
  ],
  "taylor/connections": [
    "级数收敛与还原原函数是两回事",
    "先看展开点、再看收敛范围"
  ],
  "antiderivatives/ideas": [
    "原函数族与积分常数",
    "积分常数与定义区间"
  ],
  "antiderivatives/methods": [
    "换元是逆向使用链式法则",
    "定积分换元时检查上下限"
  ],
  "antiderivatives/connections": [
    "分部积分是逆向使用乘积法则",
    "有理函数怎样拆成部分分式"
  ],
  "antiderivatives/trig-sub": [
    "先判断三角幂次的奇偶",
    "根式代换时为什么出现绝对值"
  ],
  "definite/ideas": [
    "从取样和到取样无关的极限",
    "网格要整体变细"
  ],
  "definite/methods": [
    "变上限积分的导数",
    "用新增窄条说明为什么"
  ],
  "definite/connections": [
    "用原函数计算定积分",
    "净变化的正负如何解释"
  ],
  "definite/quadrature": [
    "同样的取样数怎样用得更好",
    "多项式精确性与一般误差界"
  ],
  "applications/ideas": [
    "上下曲线与内外半径",
    "在交点处重新判断谁在上方"
  ],
  "applications/methods": [
    "从线段到弧长元素",
    "弧长、旋转面积和函数平均值"
  ],
  "applications/connections": [
    "先截断，再取极限",
    "分开检查每个无界端和奇点"
  ],
  "applications/force-work": [
    "先写出一小段的贡献",
    "压力随深度变化，力还要乘面积"
  ],
  "series/ideas": [
    "级数的定义看部分和",
    "找出几何级数与 p 级数的分界"
  ],
  "series/methods": [
    "先检通项，再选判别法",
    "交错级数的第一遗漏项控制误差"
  ],
  "series/connections": [
    "半径只管区间内部和外部",
    "两个端点要分别代回"
  ],
  "curves/ideas": [
    "用同一个参数描述横纵坐标",
    "参数方向和几何点不是一回事"
  ],
  "curves/methods": [
    "从极坐标回到平面坐标",
    "负半径怎样改变实际方向"
  ],
  "curves/connections": [
    "用小扇形算面积",
    "同一区域不要重复计入"
  ],
  "space/ideas": [
    "点积、夹角与向量投影",
    "为什么标量投影能是负数"
  ],
  "space/methods": [
    "方向向量与法向量",
    "用两条不平行向量确定法向"
  ],
  "space/connections": [
    "速度、速率和曲率",
    "同一条曲线可以走得快慢不同"
  ],
  "multivariate/ideas": [
    "多元极限要求所有接近方式一致",
    "一条反例路径就够，有限条正例不够"
  ],
  "multivariate/methods": [
    "偏导是切片，可微是线性近似",
    "切平面要同时拟合各个方向"
  ],
  "multivariate/connections": [
    "方向导数是梯度的标量投影",
    "先把方向向量化为单位向量"
  ],
  "multimax/ideas": [
    "二阶判别先看 Hessian 的符号",
    "二阶项退化时换方法"
  ],
  "multimax/methods": [
    "沿可行曲线，极值点不能再上升",
    "为什么两条梯度平行"
  ],
  "multimax/connections": [
    "用紧性保证全局最值存在",
    "分别查内部、光滑边界和角点"
  ],
  "multiple/ideas": [
    "先画区域，再写迭代积分",
    "换序后重新划分投影区间"
  ],
  "multiple/methods": [
    "雅可比行列式计量面积缩放",
    "用极坐标小扇形核对因子"
  ],
  "multiple/connections": [
    "何时用柱坐标，何时用球坐标",
    "先定几何边界，再选积分次序"
  ],
  "line-integrals/ideas": [
    "一种乘弧长，一种取沿程分量",
    "反走时看哪一种积分会变号"
  ],
  "line-integrals/methods": [
    "有势函数时只比较端点",
    "旋度为零不总能排除路径依赖"
  ],
  "line-integrals/connections": [
    "边界环流等于区域内的旋度积分",
    "外边界和内边界怎样定向"
  ],
  "line-integrals/green-flux": [
    "法向通量等于平面散度积分",
    "正向走时，对外法向在右手侧"
  ],
  "surface/ideas": [
    "面积元素由两个切向量给出",
    "选法向后再判断通量正负"
  ],
  "surface/methods": [
    "曲面积分与边界环流",
    "用右手定则连起法向与边界"
  ],
  "surface/connections": [
    "闭曲面的外向通量",
    "区分测边界上的通量和测内部的散度"
  ],
  "ode/ideas": [
    "分离变量前先找平衡解",
    "方向场显示解的局部斜率"
  ],
  "ode/methods": [
    "用积分因子凑出乘积导数",
    "先化为标准型，再带初值"
  ],
  "ode/connections": [
    "常系数方程的特征根与 Euler 步",
    "用更小的步长检验数值近似"
  ],
  "ode/logistic": [
    "增长率与平衡点",
    "人口增长最快不等于人口最多"
  ]
};
