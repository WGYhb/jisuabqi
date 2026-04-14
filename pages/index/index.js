// 修正路径错误：untils -> utils
const Calc = require('../../utils/calc.js')

Page({
  /**
   * 页面的初始数据
   */
  data: {
    sub: '',   // 显示当前计算式（如 12+34）
    num: '0'   // 显示当前输入/计算结果
  },

  // 状态标识
  numChangeFlag: false, // 切换数字输入标识（切换num1/num2）
  execFlag: false,      // 计算执行标识
  resultFlag: false,    // 结果展示标识

  /**
   * 数字按钮点击事件（0-9）
   * @param {Object} e - 事件对象，包含点击的数字值
   */
  numBtn: function (e) {
    const num = e.target.dataset.val;
    // 切换输入数字（点击运算符后，开始输入第二个数字）
    if (this.numChangeFlag) {
      this.numChangeFlag = false;
      Calc.setNum(num); // 重置为新数字，而非拼接
      this.resultFlag = false;
    } else {
      // 避免重复输入小数点（复用数字按钮逻辑处理小数点）
      if (num === '.' && this.data.num.includes('.')) return;
      // 初始值为0时，直接替换；否则拼接
      const newNum = this.data.num === '0' && num !== '.' ? num : this.data.num + num;
      Calc.setNum(newNum);
    }
    // 更新页面显示
    this.setData({
      num: Calc.getNum()
    });
  },

  /**
   * 运算符按钮点击事件（+、-、×、÷）
   * @param {Object} e - 事件对象，包含点击的运算符
   */
  opBtn: function (e) {
    const op = e.target.dataset.val;
    // 若已计算出结果，点击运算符后将结果作为新的num1
    if (this.resultFlag) {
      Calc.num1 = this.data.num;
      this.resultFlag = false;
    }
    // 保存运算符
    Calc.op = op;
    // 切换到输入第二个数字
    Calc.changeNum2();
    this.numChangeFlag = true;
    // 更新计算式显示（如 12+）
    this.setData({
      sub: `${Calc.num1} ${op}`,
    });
  },

  /**
   * 等于按钮点击事件（执行计算）
   */
  execBtn: function () {
    if (!Calc.op || this.resultFlag) return; // 无运算符/已计算，不执行
    // 执行计算
    const result = Calc.getResult();
    // 处理除零错误/非法计算
    if (result === 'Infinity' || result === 'NaN' || result === undefined) {
      this.setData({ num: '错误' });
      this.resetBtn(); // 重置计算器状态
      return;
    }
    // 更新页面显示（完整计算式 + 结果）
    this.setData({
      sub: `${Calc.num1} ${Calc.op} ${Calc.num2} =`,
      num: result
    });
    // 更新状态标识
    this.resultFlag = true;
    this.execFlag = true;
    // 将计算结果作为下一次计算的num1
    Calc.num1 = result;
    Calc.target = 'num2'; // 保持输入目标为num2，便于连续计算
  },

  /**
   * 清空按钮点击事件（C）
   */
  resetBtn: function () {
    Calc.reset(); // 调用calc.js的重置方法
    // 重置页面显示和状态标识
    this.setData({
      sub: '',
      num: '0'
    });
    this.numChangeFlag = false;
    this.execFlag = false;
    this.resultFlag = false;
  },

  /**
   * 删除按钮点击事件（DEL）
   */
  delBtn: function () {
    let currentNum = this.data.num;
    // 结果状态/错误状态下，删除后重置为0
    if (this.resultFlag || currentNum === '错误') {
      currentNum = '0';
    } else {
      // 长度为1时，重置为0；否则删除最后一位
      currentNum = currentNum.length === 1 ? '0' : currentNum.slice(0, -1);
    }
    Calc.setNum(currentNum);
    this.setData({
      num: Calc.getNum()
    });
  },

  /**
   * 正负号切换按钮事件（+/-）
   */
  negBtn: function () {
    const currentNum = this.data.num;
    if (currentNum === '0' || currentNum === '错误') return;
    // 切换正负号
    const newNum = currentNum.startsWith('-') 
      ? currentNum.slice(1) 
      : `-${currentNum}`;
    Calc.setNum(newNum);
    this.setData({
      num: Calc.getNum()
    });
  },

  /**
   * 小数点按钮点击事件
   */
  dotBtn: function () {
    // 复用数字按钮逻辑，传入小数点参数
    this.numBtn({ target: { dataset: { val: '.' } } });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {},

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {},

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {},

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {},

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {},

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {},

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {},

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {}
})