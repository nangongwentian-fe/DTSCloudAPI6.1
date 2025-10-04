function getPageContent() {

    var s = `<div id="leftPanel">       

        <div id="a_AsyncInvoke" >
            <img width="24" height="24" src="images/async.png" /><strong>异步调用测试</strong>
            <br> &emsp;
            <a id="test_calling_with_callback"  href="javascript:call(test_calling_with_callback)">callback </a> &emsp;
            <a id="test_calling_with_then"  href="javascript:call(test_calling_with_then)">then </a> &emsp;
            <a id="test_calling_with_await"  href="javascript:call(test_calling_with_await)">async/await </a> &emsp;
            <a id="test_calling_with_none"  href="javascript:call(test_calling_with_none)" class="tip-hotspot" data-tip="不使用异步等待（执行结果与预期不符）">none </a> &emsp;
        </div>

        <div id="a_DigitalTwinAPI" >
            <img width="24" height="24" src="images/acp.png" /><strong>DigitalTwinAPI</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/DigitalTwinAPI.html" target="_blank">API帮助</a> &emsp;
            <a id="test_ac_getVersion"  href="javascript:call(test_ac_getVersion)" class="tip-hotspot" data-tip="获取SDK完整版本号">GetVersion</a> &emsp;
            <a id="test_ac_reset"  href="javascript:call(test_ac_reset)" class="tip-hotspot" data-tip="重置场景到刚打开工程的状态">Reset</a> &emsp;
            <a id="test_ac_saveProject"  href="javascript:call(test_ac_saveProject)" class="tip-hotspot" data-tip="保存场景">SaveProject</a> &emsp;
            <a id="test_ac_getProjectInfo"  href="javascript:call(test_ac_getProjectInfo)" class="tip-hotspot" data-tip="获取工程信息">GetProjectInfo</a> &emsp;
            
            <a id="test_ac_destroy"  href="javascript:call(test_ac_destroy)" class="tip-hotspot" data-tip="断开API和视频流">Destroy</a><br> &emsp;
            <a id="test_ac_registerTick"  href="javascript:call(test_ac_registerTick)" class="tip-hotspot" data-tip="注册每帧调用JS">RegisterTick</a> &emsp;            
            <a id="test_ac_removeTick"  href="javascript:call(test_ac_removeTick)" class="tip-hotspot" data-tip="移除每帧调用JS">RemoveTick</a>&emsp;          
            <a id="test_ac_showTickWindow"  href="javascript:call(test_ac_showTickWindow)" class="tip-hotspot" data-tip="显示/隐藏tick调试窗口">ShowTickWindow</a>&emsp;          
            <a id="test_ac_executeJsInTickPage"  href="javascript:call(test_ac_executeJsInTickPage)" class="tip-hotspot" data-tip="在tick页面里执行Javascript代码">ExecuteJsInTickPage</a><br>&emsp;          
        </div>        

        <div id="a_DigitalTwinPlayer" >
            <img width="24" height="24" src="images/player.png" /><strong>DigitalTwinPlayer</strong>
            <br> &emsp;
            <a href="doc/DigitalTwinPlayer.html" target="_blank">API帮助</a><br> &emsp;
            <a id="test_player_setInstanceOptions"  href="javascript:call(test_player_setInstanceOptions)"><font color="#555">设置实例参数：</font>SetInstanceOptions</a><br> &emsp;
            <a id="test_player_fullscreen"  href="javascript:call(test_player_fullscreen)"><font color="#555">全屏显示：</font>Fullscreen</a><br> &emsp;
        </div>    

        <div id="a_Camera">
            <img width="24" height="24" src="images/camera.png" /><strong>Camera</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Camera.html" target="_blank">API帮助</a><br> &emsp;
            <a id="test_camera_get"  href="javascript:call(test_camera_get)"><font color="#555">获取相机位置：</font>Get</a><br> &emsp;
            <a id="test_camera_set"  href="javascript:call(test_camera_set)"><font color="#555">设置相机位置：</font>Set</a><br> &emsp;

            <a id="test_camera_lockBBox"  href="javascript:call(test_camera_lockBBox)"><font color="#555">锁定相机交互范围：</font>LockByBBox</a><br> &emsp;
            <a id="test_camera_unLockBBox"  href="javascript:call(test_camera_unLockBBox)"><font color="#555">解锁相机交互范围：</font>UnLock</a><br> &emsp;

            <a id="test_camera_getEulerAngle"  href="javascript:call(test_camera_getEulerAngle)"><font color="#555">获取两点的欧拉角：</font>GetEulerAngle</a><br> &emsp;
            <a id="test_camera_set_byArray"  href="javascript:call(test_camera_set_byArray)"><font color="#555">设置相机位置（通过数组参数）：</font>Set</a><br> &emsp;
            <a id="test_camera_set_byObject"  href="javascript:call(test_camera_set_byObject)"><font color="#555">设置相机位置（通过对象参数）：</font>Set</a><br> &emsp;
            <a id="test_camera_lookAt"  href="javascript:call(test_camera_lookAt)"><font color="#555">通过观察点设置相机位置：</font>LookAt</a><br> &emsp;
            
            <a id="test_camera_flyAround"  href="javascript:call(test_camera_flyAround)"><font color="#555">设置相机环绕：</font>FlyAround</a><br> &emsp;

            <a id="test_camera_lookAtBBox2"  href="javascript:call(test_camera_lookAtBBox2)"><font color="#555">进入物体观察模式：</font>LookAtBBox</a><br> &emsp;
            <a id="test_camera_lookAtBBox1"  href="javascript:call(test_camera_lookAtBBox1)"><font color="#555">进入自由交互模式：</font>LookAtBBox</a><br> &emsp;

            <a id="test_camera_getAnimationList"  href="javascript:call(test_camera_getAnimationList)"><font color="#555">获取导览列表：</font>GetAnimationList</a><br> &emsp;
            <a id="test_camera_getAnimationImage"  href="javascript:call(test_camera_getAnimationImage)"><font color="#555">获取导览缩略图：</font>GetAnimationImage</a><br> &emsp;
            <a id="test_camera_playAnimation"  href="javascript:call(test_camera_playAnimation)"><font color="#555">开始播放动画导航：</font>PlayAnimation</a><br> &emsp;
            <a id="test_camera_pauseAnimation"  href="javascript:call(test_camera_pauseAnimation)"><font color="#555">暂停播放动画导航：</font>PauseAnimation</a><br> &emsp;
            <a id="test_camera_resumeAnimation"  href="javascript:call(test_camera_resumeAnimation)"><font color="#555">恢复播放动画导航：</font>ResumeAnimation</a><br> &emsp;
            <a id="test_camera_stopAnimation"  href="javascript:call(test_camera_stopAnimation)"><font color="#555">停止播放动画导航：</font>StopAnimation</a><br><br> &emsp;

            <a id="test_camera_enterWorld"  href="javascript:call(test_camera_enterWorld)"><font color="#555">进入世界：</font>EnterWorld</a><br> &emsp;
            <a id="test_camera_exitWorld"  href="javascript:call(test_camera_exitWorld)"><font color="#555">退出世界：</font>ExitWorld</a><br><br> &emsp;

            <a id="test_camera_cancelFollow"  href="javascript:call(test_camera_cancelFollow)"><font color="#555">取消相机跟随：</font>CancelFollow</a><br><br> &emsp;


            <a id="test_camera_moveForward"  href="javascript:call(test_camera_moveForward)"><font color="#555">相机控制-前进：</font>MoveForward</a><br> &emsp;
            <a id="test_camera_moveBackward"  href="javascript:call(test_camera_moveBackward)"><font color="#555">相机控制-后退：</font>MoveBackward</a><br> &emsp;
            <a id="test_camera_moveLeft"  href="javascript:call(test_camera_moveLeft)"><font color="#555">相机控制-左移：</font>MoveLeft</a><br> &emsp;
            <a id="test_camera_moveRight"  href="javascript:call(test_camera_moveRight)"><font color="#555">相机控制-右移：</font>MoveRight</a><br> &emsp;
            <a id="test_camera_moveUp"  href="javascript:call(test_camera_moveUp)"><font color="#555">相机控制-上升：</font>MoveUp</a><br> &emsp;
            <a id="test_camera_moveDown"  href="javascript:call(test_camera_moveDown)"><font color="#555">相机控制-下降：</font>MoveDown</a><br> &emsp;
            <a id="test_camera_turnLeft"  href="javascript:call(test_camera_turnLeft)"><font color="#555">相机控制-左转：</font>TurnLeft</a><br> &emsp;
            <a id="test_camera_turnRight"  href="javascript:call(test_camera_turnRight)"><font color="#555">相机控制-右转：</font>TurnRight</a><br> &emsp;
            <a id="test_camera_turnUp"  href="javascript:call(test_camera_turnUp)"><font color="#555">相机控制-抬头：</font>TurnUp</a><br> &emsp;
            <a id="test_camera_turnDown"  href="javascript:call(test_camera_turnDown)"><font color="#555">相机控制-低头：</font>TurnDown</a><br> &emsp;
            <a id="test_camera_stop"  href="javascript:call(test_camera_stop)"><font color="#555">相机控制-停止：</font>Stop</a><br> &emsp;
        </div>

        <div id="a_Coord" >
            <img width="24" height="24" src="images/coord.png" /><strong>Coord</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Coord.html" target="_blank">API帮助</a><br> &emsp;
            <a id="test_coord_screen2World"  href="javascript:call(test_coord_screen2World)"><font color="#555">屏幕坐标转为世界坐标：</font>Screen2World</a><br> &emsp;
            <a id="test_coord_world2Screen"  href="javascript:call(test_coord_world2Screen)"><font color="#555">世界坐标转为屏幕坐标：</font>World2Screen</a><br> &emsp;
            <a id="test_coord_pcs2gcs"  href="javascript:call(test_coord_pcs2gcs)"><font color="#555">投影坐标转为地理坐标：</font>pcs2gcs</a><br> &emsp;
            <a id="test_coord_gcs2pcs"  href="javascript:call(test_coord_gcs2pcs)"><font color="#555">地理坐标转为投影坐标：</font>gcs2pcs</a><br> &emsp;
        </div>

        <div id="a_InfoTree" >
            <img width="24" height="24" src="images/layers.png" /><strong>InfoTree</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/InfoTree.html" target="_blank">API帮助</a><br> &emsp;
            <a id="test_layers_focus"  href="javascript:call(test_layers_focus)"><font color="#555">定位图层：</font>Focus</a><br> &emsp;   
            <a id="test_layers_hide"  href="javascript:call(test_layers_hide)"><font color="#555">隐藏图层：</font>Hide</a><br> &emsp;   
            <a id="test_layers_show"  href="javascript:call(test_layers_show)"><font color="#555">显示图层：</font>Show</a><br> &emsp;   
            <a id="test_layers_get"  href="javascript:call(test_layers_get)"><font color="#555">获取图层树信息：</font>Get</a><br><br> &emsp;

            <a id="test_layers_getBPFunction"  href="javascript:call(test_layers_getBPFunction)"><font color="#555">查询图层树上对象的蓝图函数：</font>GetBPFunction</a><br> &emsp;   
            <a id="test_layers_callBPFunction"  href="javascript:call(test_layers_callBPFunction)"><font color="#555">调用图层树上对象的蓝图函数：</font>CallBPFunction</a><br><br> &emsp;   

            <a id="test_layers_addSomeTags"  href="javascript:call(test_layers_addSomeTags)"><font color="#555">添加GroupId测试数据：</font>AddSomeObjects</a><br> &emsp;
            <a id="test_layers_showByGroupId"  href="javascript:call(test_layers_showByGroupId)"><font color="#555">通过groupId控制一批对象的显示：</font>ShowByGroupId</a><br> &emsp;
            <a id="test_layers_hideByGroupId"  href="javascript:call(test_layers_hideByGroupId)"><font color="#555">通过groupId控制一批对象的隐藏：</font>HideByGroupId</a><br> &emsp;
            <a id="test_layers_highlightByGroupId"  href="javascript:call(test_layers_highlightByGroupId)"><font color="#555">通过groupId高亮一批对象：</font>HighlightByGroupId</a><br> &emsp;
            </font><a id="test_layers_deleteByGroupId"  href="javascript:call(test_layers_deleteByGroupId)"><font color="#555">通过groupId删除一批对象：</font>DeleteByGroupId</a><br> &emsp;
        </div>

        <div id="a_CameraTour" >
            <img width="24" height="24" src="images/cameraTour.png" /><strong>CameraTour</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/CameraTour.html" target="_blank">API帮助</a> &emsp;
            <a id="test_cameraTour_add"  href="javascript:call(test_cameraTour_add)" class="tip-hotspot" data-tip="添加动画导览">Add</a> &emsp;
            <a id="test_cameraTour_update"  href="javascript:call(test_cameraTour_update)" class="tip-hotspot" data-tip="修改动画导览">Update</a> &emsp;
            <a id="test_cameraTour_play"  href="javascript:call(test_cameraTour_play)" class="tip-hotspot" data-tip="播放动画导览">Play</a> &emsp;
            
            <a id="test_cameraTour_setMouseClickToPause"  href="javascript:call(test_cameraTour_setMouseClickToPause)" class="tip-hotspot" data-tip="设置导览播放时鼠标点击是否暂停">SetMouseClickToPause</a> &emsp;
            <a id="test_cameraTour_setTime"  href="javascript:call(test_cameraTour_setTime)" class="tip-hotspot" data-tip="设置导览从某时刻播放">SetTime</a> &emsp;
            
            
            <a id="test_cameraTour_pause"  href="javascript:call(test_cameraTour_pause)" class="tip-hotspot" data-tip="暂停">Pause</a> &emsp;
            <a id="test_cameraTour_resume"  href="javascript:call(test_cameraTour_resume)" class="tip-hotspot" data-tip="继续">Resume</a> &emsp;
            <a id="test_cameraTour_stop"  href="javascript:call(test_cameraTour_stop)" class="tip-hotspot" data-tip="停止动画导览">Stop</a> &emsp;
            <a id="test_cameraTour_delete"  href="javascript:call(test_cameraTour_delete)" class="tip-hotspot" data-tip="删除动画导览">Delete</a> &emsp;
        </div>

        <div id="a_TileLayer" >
            <img width="24" height="24" src="images/tilelayer.png" /><strong>TileLayer</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/TileLayer.html" target="_blank">API帮助</a><br> &emsp;
            <a id="test_tileLayer_add"  href="javascript:call(test_tileLayer_add)"><font color="#555">从文件添加TileLayer图层：</font>Add</a><br> &emsp;
            <a id="test_tileLayer_update"  href="javascript:call(test_tileLayer_update)"><font color="#555">修改TileLayer图层：</font>Update</a><br> &emsp;
            <a id="test_tileLayer_delete"  href="javascript:call(test_tileLayer_delete)"><font color="#555">删除TileLayer图层：</font>Delete</a><br> &emsp;
            <a id="test_tileLayer_focus"  href="javascript:call(test_tileLayer_focus)"><font color="#555">定位TileLayer：</font>Focus</a><br> &emsp;
            <a id="test_tileLayer_clear"  href="javascript:call(test_tileLayer_clear)"><font color="#555">清空TileLayer：</font>Clear</a><br> &emsp;
            
            <a id="test_tileLayer_get"  href="javascript:call(test_tileLayer_get)"><font color="#555">获取TileLayer图层信息：</font>Get</a><br> &emsp;                                                                                                                                                                                                                                     
            <a id="test_tileLayer_get_flattenSupported"  href="javascript:call(test_tileLayer_get_flattenSupported)"><font color="#555">查询所有图层是否支持压平：</font>getAllFlattenInfo</a><br> &emsp;
            <a id="test_tileLayer_setViewHeightRange"  href="javascript:call(test_tileLayer_setViewHeightRange)"><font color="#555">设置TileLayer可视高度范围：</font>SetViewHeightRange</a><br><br> &emsp;
            <a id="test_tileLayer_setViewportVisible"  href="javascript:call(test_tileLayer_setViewportVisible)"><font color="#555">设置图层在多视口下可见性：</font>SetViewportVisible</a><br>&emsp;
            <a id="test_tileLayer_getObjectIDs"  href="javascript:call(test_tileLayer_getObjectIDs)"><font color="#555">获取指定TileLayer包含的所有Actor对象的ID：</font>getObjectIDs</a><br><br> &emsp;
            <a id="test_tileLayer_getActorInfoFromDB"  href="javascript:call(test_tileLayer_getActorInfoFromDB)"><font color="#555">查询空间库的Actor信息：</font>getActorInfoFromDB</a><br><br> &emsp;
            <a id="test_tileLayer_getActorInfo"  href="javascript:call(test_tileLayer_getActorInfo)"><font color="#555">查询Actor的矩阵和bound信息：</font>GetActorInfo</a><br> &emsp;
            <a id="test_tileLayer_show"  href="javascript:call(test_tileLayer_show)"><font color="#555">显示当前选中的TileLayer图层：</font>Show</a><br> &emsp;
            <a id="test_tileLayer_hide"  href="javascript:call(test_tileLayer_hide)"><font color="#555">隐藏当前选中的TileLayer图层：</font>Hide</a><br><br> &emsp;
            <a id="test_tileLayer_enableXRay"  href="javascript:call(test_tileLayer_enableXRay)"><font color="#555">启用X光效果：</font>EnableXRay</a><br> &emsp;
            <a id="test_tileLayer_disableXRay"  href="javascript:call(test_tileLayer_disableXRay)"><font color="#555">停用X光效果：</font>DisableXRay</a><br><br> &emsp;
            <a id="test_tileLayer_actor_show"  href="javascript:call(test_tileLayer_actor_show)"><font color="#555">显示当前选中的Actor：</font>ShowActor</a><br> &emsp;
            <a id="test_tileLayer_actor_hide"  href="javascript:call(test_tileLayer_actor_hide)"><font color="#555">隐藏当前选中的Actor：</font>HideActor</a><br> &emsp;
            <a id="test_tileLayer_actors_show"  href="javascript:call(test_tileLayer_actors_show)"><font color="#555">显示图层中指定的多个Actor：</font>ShowActors</a><br> &emsp;
            <a id="test_tileLayer_actors_hide"  href="javascript:call(test_tileLayer_actors_hide)"><font color="#555">隐藏图层中指定的多个Actor：</font>HideActors</a><br> &emsp;                                                                                                                                                                                                                                                                                   
            <a id="test_tileLayer_actor_focus"  href="javascript:call(test_tileLayer_actor_focus)"><font color="#555">定位当前选中的Actor：</font>FocusActor</a><br> &emsp;
            <a id="test_tileLayer_actors_focus"  href="javascript:call(test_tileLayer_actors_focus)"><font color="#555">定位多个Actors：</font>FocusActors</a><br><br> &emsp; 

            <a id="testcase_simulate_building_process"  href="javascript:call(testcase_simulate_building_process)"><font color="#555">模拟建筑建造过程：</font>BuildingDemo</a><br><br> &emsp; 

            <a id="test_tileLayer_actor_highlight"  href="javascript:call(test_tileLayer_actor_highlight)"><font color="#555">高亮当前选中的Actor：</font>HighlightActor</a><br> &emsp;
            <a id="test_tileLayer_actor_highlight_by_color"  href="javascript:call(test_tileLayer_actor_highlight_by_color)"><font color="#555">高亮当前选中的Actor：</font>HighlightActorWithColor</a><br> &emsp;
            
            <a id="test_tileLayer_actor_stopHighlight"  href="javascript:call(test_tileLayer_actor_stopHighlight)"><font color="#555">停止高亮当前选中的Actor：</font>StopHighlightActor</a><br> &emsp;
            <a id="test_tileLayer_actor_highlight_actors"  href="javascript:call(test_tileLayer_actor_highlight_actors)"><font color="#555">高亮多个Actors：</font>HighlightActors</a><br> &emsp;
            <a id="test_tileLayer_actor_highlight_actors_by_color"  href="javascript:call(test_tileLayer_actor_highlight_actors_by_color)"><font color="#555">高亮多个Actors：</font>HighlightActorsWithColor</a><br> &emsp;

            <a id="test_tileLayer_actor_stopHighlight_actors"  href="javascript:call(test_tileLayer_actor_stopHighlight_actors)"><font color="#555">停止高亮多个Actors：</font>StopHighlightActors</a><br><br> &emsp;
            <a id="test_tileLayer_actor_stopHighlightAllActors"  href="javascript:call(test_tileLayer_actor_stopHighlightAllActors)"><font color="#555">停止高亮所有Actors：</font>StopHighlightAllActors</a><br><br> &emsp;

            
            <a id="test_tileLayer_actor_showAllActors"  href="javascript:call(test_tileLayer_actor_showAllActors)"><font color="#555">显示当前TileLayer的所有Actor：</font>ShowAllActors</a><br> &emsp;
            <a id="test_tileLayer_actor_hideAllActors"  href="javascript:call(test_tileLayer_actor_hideAllActors)"><font color="#555">隐藏当前TileLayer的所有Actor：</font>HideAllActors</a><br><br> &emsp;

            <a id="test_tileLayer_enableFluid"  href="javascript:call(test_tileLayer_enableFluid)" class="tip-hotspot" data-tip="开启图层支持流体">开启支持流体仿真：EnableFluid</a><br><br>&emsp;
            <a id="test_tileLayer_actor_enableClip"  href="javascript:call(test_tileLayer_actor_enableClip)"><font color="#555">打开TileLayer的裁切功能：</font>EnableClip</a><br> &emsp;
            <a id="test_tileLayer_actor_disableClip"  href="javascript:call(test_tileLayer_actor_disableClip)"><font color="#555">关闭TileLayer的裁切功能：</font>DisableClip</a><br><br> &emsp;
            <a id="test_tileLayer_actor_setStyle"  href="javascript:call(test_tileLayer_actor_setStyle)"><font color="#555">为TileLayer图层设置样式：</font>SetStyle</a><br> &emsp;
            <a id="test_tileLayer_actor_setHeatMapStyle"  href="javascript:call(test_tileLayer_actor_setHeatMapStyle)"><font color="#555">为TileLayer图层设置海拔热力样式：</font>SetAltitudeHeatMap</a><br> &emsp;
            
            <a id="test_tileLayer_actor_resetStyle"  href="javascript:call(test_tileLayer_actor_resetStyle)"><font color="#555">为TileLayer图层恢复样式：</font>ResetStyle</a><br><br> &emsp;
            <a id="test_tileLayer_actor_setCollision"  href="javascript:call(test_tileLayer_actor_setCollision)"><font color="#555">设置TileLayer图层碰撞信息：</font>SetCollision</a><br> &emsp;
            <a id="test_tileLayer_actor_getCollision"  href="javascript:call(test_tileLayer_actor_getCollision)"><font color="#555">获取TileLayer图层碰撞信息：</font>GetCollision</a><br><br> &emsp;
            

            <a id="test_tileLayer_setPointCloudSize"  href="javascript:call(test_tileLayer_setPointCloudSize)"><font color="#555">设置点云尺寸(仅对点云模型生效)：</font>SetPointCloudSize</a><br><br> &emsp;
            <a id="test_tileLayer_setDecalAttach"  href="javascript:call(test_tileLayer_setDecalAttach)"><font color="#555">设置图层对贴花类型对象的贴合支持：</font>SetEnableDecal</a><br><br> &emsp;
            
            <a id="test_tileLayer_setAttachWMTSLayer"  href="javascript:call(test_tileLayer_setAttachWMTSLayer)"><font color="#555">设置TileLayer是否支持对网络图层服务进行贴合：</font>EnableImageLayerDecal</a><br><br> &emsp;
            

            <a id="test_tileLayer_modifier_add"  href="javascript:call(test_tileLayer_modifier_add)"><font color="#555">添加单个压平：</font>AddModifier</a><br> &emsp;
            <a id="test_tileLayer_modifier_update"  href="javascript:call(test_tileLayer_modifier_update)"><font color="#555">修改压平操作：</font>UpdateModifier</a><br> &emsp;
            <a id="test_tileLayer_modifier_delete"  href="javascript:call(test_tileLayer_modifier_delete)"><font color="#555">删除压平操作：</font>DeleteModifier</a><br> &emsp;

            <a id="test_tileLayer_modifier_addModifierByCoordinates"  href="javascript:call(test_tileLayer_modifier_addModifierByCoordinates)"><font color="#555">添加多个压平：</font>AddModifiers</a><br> &emsp;
            <a id="test_tileLayer_modifier_addModifierByShapeFile"  href="javascript:call(test_tileLayer_modifier_addModifierByShapeFile)"><font color="#555">添加ShapeFile压平：</font>AddModifierByShapeFile</a><br> &emsp;
            <a id="test_tileLayer_modifier_clear"  href="javascript:call(test_tileLayer_modifier_clear)"><font color="#555">清空压平操作：</font>ClearModifier</a><br><br> &emsp;

            <a id="test_tileLayer_hole_addHoleByShapeFile"  href="javascript:call(test_tileLayer_hole_addHoleByShapeFile)"><font color="#555">添加ShapeFile挖洞：</font>AddHoleByShapeFile</a><br> &emsp;
            <a id="test_tileLayer_hole_addHoleByCoordinates"  href="javascript:call(test_tileLayer_hole_addHoleByCoordinates)"><font color="#555">添加挖洞：</font>AddHole</a><br> &emsp;
            <a id="test_tileLayer_hole_update"  href="javascript:call(test_tileLayer_hole_update)"><font color="#555">修改挖洞操作：</font>UpdateHole</a><br> &emsp;
            <a id="test_tileLayer_hole_delete"  href="javascript:call(test_tileLayer_hole_delete)"><font color="#555">删除挖洞操作：</font>DeleteHole</a><br> &emsp;
            <a id="test_tileLayer_hole_clear"  href="javascript:call(test_tileLayer_hole_clear)"><font color="#555">清空挖洞操作：</font>ClearHole</a><br><br> &emsp;
        </div>

        <div id="a_MarkerLayer">
            <img width="24" height="24" src="images/markerLayer.png" /><strong>MarkerLayer</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/MarkerLayer.html" target="_blank">API帮助</a>&emsp;
            <a id="test_markerLayer_add"  href="javascript:call(test_markerLayer_add)" class="tip-hotspot" data-tip="添加标注图层对象">Add</a>&emsp;
            <a id="test_markerLayer_update"  href="javascript:call(test_markerLayer_update)" class="tip-hotspot" data-tip="修改标注图层对象">Update</a>&emsp;
            <a id="test_markerLayer_delete"  href="javascript:call(test_markerLayer_delete)" class="tip-hotspot" data-tip="删除标注图层对象">Delete</a>&emsp;
            <a id="test_markerLayer_clear"  href="javascript:call(test_markerLayer_clear)" class="tip-hotspot" data-tip="清空所有标注图层对象">Clear</a>&emsp;
            <a id="test_markerLayer_focus"  href="javascript:call(test_markerLayer_focus)" class="tip-hotspot" data-tip="定位标注图层对象">Focus</a>            &emsp;
            <a id="test_markerLayer_focus_marker"  href="javascript:call(test_markerLayer_focus_marker)" class="tip-hotspot" data-tip="定位标注图层对象内部的某个标记点">FocusByMarkerId</a>            &emsp;
            
            <a id="test_markerLayer_show"  href="javascript:call(test_markerLayer_show)" class="tip-hotspot" data-tip="显示指定标注图层对象">Show</a>&emsp;
            <a id="test_markerLayer_hide"  href="javascript:call(test_markerLayer_hide)" class="tip-hotspot" data-tip="隐藏指定标注图层对象">Hide</a>&emsp;
            <a id="test_markerLayer_showAll"  href="javascript:call(test_markerLayer_showAll)" class="tip-hotspot" data-tip="显示所有标注图层对象">ShowAll</a> &emsp;
            <a id="test_markerLayer_hideAll"  href="javascript:call(test_markerLayer_hideAll)" class="tip-hotspot" data-tip="隐藏所有标注图层对象">HideAll</a>&emsp;
            <a id="test_markerLayer_setViewHeightRange"  href="javascript:call(test_markerLayer_setViewHeightRange)" class="tip-hotspot" data-tip="设置标注图层对象的可视高度范围">SetViewHeightRange</a>&emsp;
            
        </div>

        <div id="a_Marker">
            <img width="24" height="24" src="images/tag.png" /><strong>Marker</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/Marker.html" target="_blank">API帮助</a>&emsp;
            <a id="test_marker_add"  href="javascript:call(test_marker_add)" class="tip-hotspot" data-tip="添加标注">Add</a>&emsp;
            <a id="test_marker_update"  href="javascript:call(test_marker_update)" class="tip-hotspot" data-tip="修改标注">Update</a>&emsp;
            <a id="test_marker_delete"  href="javascript:call(test_marker_delete)" class="tip-hotspot" data-tip="删除标注">Delete</a>&emsp;
            <a id="test_marker_clear"  href="javascript:call(test_marker_clear)" class="tip-hotspot" data-tip="清空所有标注">Clear</a>&emsp;
            <a id="test_marker_focus"  href="javascript:call(test_marker_focus)" class="tip-hotspot" data-tip="定位标注">Focus</a>            &emsp;
            <a id="test_marker_focusAll"  href="javascript:call(test_marker_focusAll)" class="tip-hotspot" data-tip="定位显示所有标注">FocusAll</a>&emsp;
            <a id="test_marker_show"  href="javascript:call(test_marker_show)" class="tip-hotspot" data-tip="显示指定标注">Show</a>&emsp;
            <a id="test_marker_showAll"  href="javascript:call(test_marker_showAll)" class="tip-hotspot" data-tip="显示所有标注">ShowAll</a> &emsp;
            <a id="test_marker_hideAll"  href="javascript:call(test_marker_hideAll)" class="tip-hotspot" data-tip="隐藏所有标注">HideAll</a>&emsp;
            <a id="test_marker_hide"  href="javascript:call(test_marker_hide)" class="tip-hotspot" data-tip="隐藏指定标注">Hide</a>&emsp;

            <a id="test_marker_showByGroupId"  href="javascript:call(test_marker_showByGroupId)" class="tip-hotspot" data-tip="按分组显示标注">ShowByGroupId</a>&emsp;
            <a id="test_marker_hideByGroupId"  href="javascript:call(test_marker_hideByGroupId)" class="tip-hotspot" data-tip="按分组隐藏标注">HideByGroupId</a>&emsp;
            <a id="test_marker_deleteByGroupId"  href="javascript:call(test_marker_deleteByGroupId)" class="tip-hotspot" data-tip="按分组删除标注">DeleteByGroupId</a>&emsp;


            <a id="test_marker_setViewportVisible"  href="javascript:call(test_marker_setViewportVisible)" class="tip-hotspot" data-tip="设置多视口可见">SetViewportVisible</a> &emsp;


            <a id="test_marker_get"  href="javascript:call(test_marker_get)" class="tip-hotspot" data-tip="获取指定标注信息">Get</a><br><br>&emsp;
            <a id="test_marker_setAttachCustomObject"  href="javascript:call(test_marker_setAttachCustomObject)"><font color="#555">设置自定义对象贴合：</font>setAttachCustomObject</a><br><br>&emsp;
            <a id="test_marker_showPopupWindow"  href="javascript:call(test_marker_showPopupWindow)"><font color="#555">显示标注的弹出窗口：</font>ShowPopupWindow</a><br>&emsp;
            <a id="test_marker_hidePopupWindow"  href="javascript:call(test_marker_hidePopupWindow)"><font color="#555">隐藏标注的弹出窗口：</font>HidePopupWindow</a><br>&emsp;
            <a id="test_marker_showAllPopupWindow"  href="javascript:call(test_marker_showAllPopupWindow)"><font color="#555">显示所有弹出窗口：</font>ShowAllPopupWindow</a><br>&emsp;
            <a id="test_marker_hideAllPopupWindow"  href="javascript:call(test_marker_hideAllPopupWindow)"><font color="#555">隐藏所有弹出窗口：</font>HideAllPopupWindow</a><br><br>&emsp;                                                                                                                                                                                                                                                                                                                                                                                                                                                         
            <a id="test_marker_add_canvas"  href="javascript:call(test_marker_add_canvas)"><font color="#555">用canvas绘制标签的imagePath属性：</font>Add</a> <br><br>&emsp;
            
            <font color="#555">属性修改测试：</font><br />&emsp;&emsp;
            <a id="test_marker_setAnchors"  href="javascript:call(test_marker_setAnchors)" class="tip-hotspot" data-tip="修改标注的属性：锚点">Anchors</a>&emsp;
            <a id="test_marker_setCoordinate"  href="javascript:call(test_marker_setCoordinate)" class="tip-hotspot" data-tip="修改标注的属性：坐标值">Coordinate</a>&emsp;
            <a id="test_marker_setImagePath"  href="javascript:call(test_marker_setImagePath)" class="tip-hotspot" data-tip="修改标注的属性：图片地址">ImagePath</a>&emsp;
            <a id="test_marker_setImageSize"  href="javascript:call(test_marker_setImageSize)" class="tip-hotspot" data-tip="修改标注的属性：图片大小">ImageSize</a>&emsp;
            <a id="test_marker_setURL"  href="javascript:call(test_marker_setURL)" class="tip-hotspot" data-tip="修改标注的属性：URL">URL</a>&emsp;
            <a id="test_marker_setText"  href="javascript:call(test_marker_setText)" class="tip-hotspot" data-tip="修改标注的属性：显示文本">Text</a>&emsp;
            <a id="test_marker_setRange"  href="javascript:call(test_marker_setRange)" class="tip-hotspot" data-tip="修改标注的属性：可见距离">Range</a>&emsp;
            <a id="test_marker_setFontColor"  href="javascript:call(test_marker_setFontColor)" class="tip-hotspot" data-tip="修改标注的属性：文本颜色">FontColor</a>&emsp;
            <a id="test_marker_setTextBackgroundColor"  href="javascript:call(test_marker_setTextBackgroundColor)" class="tip-hotspot" data-tip="修改标注的属性：文本背景颜色">TextBackgroundColor</a>&emsp;
            <a id="test_marker_setTextOutlineColor"  href="javascript:call(test_marker_setTextOutlineColor)" class="tip-hotspot" data-tip="修改标注的属性：文本边框颜色">SetFontOutlineColor</a>&emsp;

            <a id="test_marker_setFontOutlineSize"  href="javascript:call(test_marker_setFontOutlineSize)" class="tip-hotspot" data-tip="修改标注的属性：文本边框尺寸">SetFontOutlineSize</a>&emsp;
            <a id="test_marker_setGroupId"  href="javascript:call(test_marker_setGroupId)" class="tip-hotspot" data-tip="修改标注的属性：分组GroupId">SetGroupId</a>&emsp;
            <a id="test_marker_setUserData"  href="javascript:call(test_marker_setUserData)" class="tip-hotspot" data-tip="修改标注的属性：自定义数据">SetUserData</a>&emsp;
            <a id="test_marker_setHoverImagePath"  href="javascript:call(test_marker_setHoverImagePath)" class="tip-hotspot" data-tip="修改标注的属性：hover图片路径">SetHoverImagePath</a>&emsp;
            <a id="test_marker_setTextOffset"  href="javascript:call(test_marker_setTextOffset)" class="tip-hotspot" data-tip="修改标注的属性：文本偏移">SetTextOffset</a>&emsp;
            <a id="test_marker_setFontSize"  href="javascript:call(test_marker_setFontSize)" class="tip-hotspot" data-tip="修改标注的属性：字体大小">SetFontSize</a>&emsp;
            <a id="test_marker_setTextRange"  href="javascript:call(test_marker_setTextRange)" class="tip-hotspot" data-tip="修改标注的属性：文本可见范围">SetTextRange</a>&emsp;
            <a id="test_marker_setAutoHidePopupWindow"  href="javascript:call(test_marker_setAutoHidePopupWindow)" class="tip-hotspot" data-tip="修改标注的属性：自动隐藏弹窗">SetAutoHidePopupWindow</a>&emsp;
            <a id="test_marker_setPopupSize"  href="javascript:call(test_marker_setPopupSize)" class="tip-hotspot" data-tip="修改标注的属性：弹窗尺寸">SetPopupSize</a>&emsp;
            <a id="test_marker_setPopupOffset"  href="javascript:call(test_marker_setPopupOffset)" class="tip-hotspot" data-tip="修改标注的属性：弹窗偏移">SetPopupOffset</a>&emsp;
            <a id="test_marker_setLineSize"  href="javascript:call(test_marker_setLineSize)" class="tip-hotspot" data-tip="修改标注的属性：牵引线尺寸">SetLineSize</a>&emsp;
            <a id="test_marker_setLineColor"  href="javascript:call(test_marker_setLineColor)" class="tip-hotspot" data-tip="修改标注的属性：牵引线颜色">SetLineColor</a>&emsp;
            <a id="test_marker_setLineOffset"  href="javascript:call(test_marker_setLineOffset)" class="tip-hotspot" data-tip="修改标注的属性：牵引线偏移">SetLineOffset</a>&emsp;
            <a id="test_marker_setPriority"  href="javascript:call(test_marker_setPriority)" class="tip-hotspot" data-tip="修改标注的属性：牵引线偏移">SetPriority</a>&emsp;
            <a id="test_marker_setOcclusionCull"  href="javascript:call(test_marker_setOcclusionCull)" class="tip-hotspot" data-tip="修改标注的属性：牵引线偏移">SetOcclusionCull</a>&emsp;
            
            <a id="test_marker_setClusterStyle"  href="javascript:call(test_marker_setClusterStyle)" class="tip-hotspot" data-tip="设置聚合后的样式">SetClusterStyle</a>&emsp;
            
        </div>
        
        <div id="a_Marker3D" >
            <img width="24" height="24" src="images/tag.png" /><strong>Marker3D</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/Marker3D.html" target="_blank">API帮助</a>&emsp;
            <a id="test_marker3d_add"  href="javascript:call(test_marker3d_add)" class="tip-hotspot" data-tip="添加3D标注">Add</a>&emsp;
            <a id="test_marker3d_update"  href="javascript:call(test_marker3d_update)" class="tip-hotspot" data-tip="修改3D标注">Update</a>&emsp;
            <a id="test_marker3d_delete"  href="javascript:call(test_marker3d_delete)" class="tip-hotspot" data-tip="删除3D标注">Delete</a>&emsp;
            <a id="test_marker3d_clear"  href="javascript:call(test_marker3d_clear)" class="tip-hotspot" data-tip="清空所有3D标注">Clear</a>&emsp;
            <a id="test_marker3d_focus"  href="javascript:call(test_marker3d_focus)" class="tip-hotspot" data-tip="定位3D标注">Focus</a>&emsp;
            <a id="test_marker3d_show"  href="javascript:call(test_marker3d_show)" class="tip-hotspot" data-tip="显示指定3D标注">Show</a>&emsp;
            <a id="test_marker3d_hide"  href="javascript:call(test_marker3d_hide)" class="tip-hotspot" data-tip="隐藏指定3D标注">Hide</a>&emsp;
            <a id="test_marker3d_showAll"  href="javascript:call(test_marker3d_showAll)" class="tip-hotspot" data-tip="显示所有3D标注">ShowAll</a> &emsp;
            <a id="test_marker3d_hideAll"  href="javascript:call(test_marker3d_hideAll)" class="tip-hotspot" data-tip="隐藏所有3D标注">HideAll</a>&emsp;
            <a id="test_marker3d_get"  href="javascript:call(test_marker3d_get)" class="tip-hotspot" data-tip="获取指定3D标注信息">Get</a><br><br>&emsp;

            <a id="test_marker3d_setViewHeightRange"  href="javascript:call(test_marker3d_setViewHeightRange)" class="tip-hotspot" data-tip="设置可视高度范围">SetViewHeightRange</a>&emsp;
            <a id="test_marker3d_setAttachCustomObject" title="设置自定义对象贴合"  href="javascript:call(test_marker3d_setAttachCustomObject)">SetAttachCustomObject</a><br><br>&emsp;

            <a id="test_marker3d_getBPFunction"  href="javascript:call(test_marker3d_getBPFunction)" class="tip-hotspot" data-tip="获取3D标注包含的蓝图函数信息">GetBPFunction</a> &emsp;
            <a id="test_marker3d_callBatchFunction"  href="javascript:call(test_marker3d_callBatchFunction)" class="tip-hotspot" data-tip="调用多个蓝图函数">CallBPFunction</a><br><br> &emsp;
            

            <a id="test_marker3d_showByGroupId"  href="javascript:call(test_marker3d_showByGroupId)" class="tip-hotspot" data-tip="按分组显示3D标注">ShowByGroupId</a>&emsp;
            <a id="test_marker3d_hideByGroupId"  href="javascript:call(test_marker3d_hideByGroupId)" class="tip-hotspot" data-tip="按分组隐藏3D标注">HideByGroupId</a>&emsp;
            <a id="test_marker3d_deleteByGroupId"  href="javascript:call(test_marker3d_deleteByGroupId)" class="tip-hotspot" data-tip="按分组删除3D标注">DeleteByGroupId</a>&emsp;
            
        </div>

        <div id="a_Tag" >
            <img width="24" height="24" src="images/tag.png" /><strong>Tag</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Tag.html" target="_blank">API帮助</a> &emsp;
            <a id="test_tag_add"  href="javascript:call(test_tag_add)" class="tip-hotspot" data-tip="添加标签">Add</a> &emsp;
            <a id="test_tag_update"  href="javascript:call(test_tag_update)" class="tip-hotspot" data-tip="修改标签">Update</a> &emsp;
            <a id="test_tag_delete"  href="javascript:call(test_tag_delete)" class="tip-hotspot" data-tip="删除标签">Delete</a> &emsp;
            <a id="test_tag_clear"  href="javascript:call(test_tag_clear)" class="tip-hotspot" data-tip="清空所有标签">Clear</a> &emsp;
            <a id="test_tag_focus"  href="javascript:call(test_tag_focus)" class="tip-hotspot" data-tip="定位标签">Focus</a> &emsp;
            <a id="test_tag_focusAll"  href="javascript:call(test_tag_focusAll)" class="tip-hotspot" data-tip="定位显示所有标签">FocusAll</a> &emsp;
            <a id="test_tag_show"  href="javascript:call(test_tag_show)" class="tip-hotspot" data-tip="显示指定标签">Show</a> &emsp;
            <a id="test_tag_showAll"  href="javascript:call(test_tag_showAll)" class="tip-hotspot" data-tip="显示所有标签">ShowAll</a>  &emsp;
            <a id="test_tag_hideAll"  href="javascript:call(test_tag_hideAll)" class="tip-hotspot" data-tip="隐藏所有标签">HideAll</a> &emsp;
            <a id="test_tag_hide"  href="javascript:call(test_tag_hide)" class="tip-hotspot" data-tip="隐藏指定标签">Hide</a> &emsp;
            <a id="test_tag_get"  href="javascript:call(test_tag_get)" class="tip-hotspot" data-tip="获取指定标签信息">Get</a> <br><br>&emsp;
            <a id="test_tag_showPopupWindow"  href="javascript:call(test_tag_showPopupWindow)"><font color="#555">显示标签的弹出窗口：</font>ShowPopupWindow</a><br>&emsp;
            <a id="test_tag_hidePopupWindow"  href="javascript:call(test_tag_hidePopupWindow)"><font color="#555">隐藏标签的弹出窗口：</font>HidePopupWindow</a><br>&emsp;
            <a id="test_tag_showAllPopupWindow"  href="javascript:call(test_tag_showAllPopupWindow)"><font color="#555">显示所有弹出窗口：</font>ShowAllPopupWindow</a><br>&emsp;
            <a id="test_tag_hideAllPopupWindow"  href="javascript:call(test_tag_hideAllPopupWindow)"><font color="#555">隐藏所有弹出窗口：</font>HideAllPopupWindow</a><br><br>&emsp;
            <a id="test_tag_add_canvas"  href="javascript:call(test_tag_add_canvas)"><font color="#555">用canvas绘制标签的imagePath属性：</font>Add</a> <br><br>&emsp;                                                                                                                                                                                                                                                                                                                                                                                                                        
            <font color="#555">属性修改测试：</font><br /> &emsp; &emsp;
            <a id="test_tag_setCoordinate"  href="javascript:call(test_tag_setCoordinate)" class="tip-hotspot" data-tip="修改标签的属性：坐标值">Coordinate</a> &emsp;
            <a id="test_tag_setImagePath"  href="javascript:call(test_tag_setImagePath)" class="tip-hotspot" data-tip="修改标签的属性：图片地址">ImagePath</a> &emsp;
            <a id="test_tag_setImageSize"  href="javascript:call(test_tag_setImageSize)" class="tip-hotspot" data-tip="修改标签的属性：图片大小">ImageSize</a> &emsp;
            <a id="test_tag_setURL"  href="javascript:call(test_tag_setURL)" class="tip-hotspot" data-tip="修改标签的属性：URL">URL</a> &emsp;
            <a id="test_tag_setText"  href="javascript:call(test_tag_setText)" class="tip-hotspot" data-tip="修改标签的属性：显示文本">Text</a> &emsp;
            <a id="test_tag_setRange"  href="javascript:call(test_tag_setRange)" class="tip-hotspot" data-tip="修改标签的属性：可见距离">Range</a> &emsp;
            <a id="test_tag_setTextColor"  href="javascript:call(test_tag_setTextColor)" class="tip-hotspot" data-tip="修改标签的属性：文本颜色">TextColor</a> &emsp;
            <a id="test_tag_setTextBackgroundColor"  href="javascript:call(test_tag_setTextBackgroundColor)" class="tip-hotspot" data-tip="修改标签的属性：文本背景颜色">TextBackgroundColor</a> &emsp;
            <a id="test_tag_setTextBorderColor"  href="javascript:call(test_tag_setTextBorderColor)" class="tip-hotspot" data-tip="修改标签的属性：文本边框颜色">TextBorderColor</a> &emsp;
            <a id="test_tag_setShowLine"  href="javascript:call(test_tag_setShowLine)" class="tip-hotspot" data-tip="修改标签的属性：是否显示牵引线">ShowLine</a> &emsp;
        </div>

        <div id="a_CustomTag" >
            <img width="24" height="24" src="images/ctag.png" /><strong>CustomTag</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/CustomTag.html" target="_blank">API帮助</a> &emsp;
            <a id="test_ctag_add"  href="javascript:call(test_ctag_add)" class="tip-hotspot" data-tip="添加自定义标签">Add</a> &emsp;
            <a id="test_ctag_update"  href="javascript:call(test_ctag_update)" class="tip-hotspot" data-tip="修改自定义标签">Update</a> &emsp;
            <a id="test_ctag_delete"  href="javascript:call(test_ctag_delete)" class="tip-hotspot" data-tip="删除自定义标签">Delete</a> &emsp;
            <a id="test_ctag_clear"  href="javascript:call(test_ctag_clear)" class="tip-hotspot" data-tip="清空自定义标签">Clear</a> &emsp;
            <a id="test_ctag_focus"  href="javascript:call(test_ctag_focus)" class="tip-hotspot" data-tip="定位自定义标签">Focus</a>
             &emsp;
            <a id="test_ctag_show"  href="javascript:call(test_ctag_show)" class="tip-hotspot" data-tip="显示指定的自定义标签">Show</a> &emsp;
            <a id="test_ctag_showAll"  href="javascript:call(test_ctag_showAll)" class="tip-hotspot" data-tip="显示所有自定义标签">ShowAll</a>  &emsp;
            <a id="test_ctag_hideAll"  href="javascript:call(test_ctag_hideAll)" class="tip-hotspot" data-tip="隐藏所有自定义标签">HideAll</a> &emsp;
            <a id="test_ctag_hide"  href="javascript:call(test_ctag_hide)" class="tip-hotspot" data-tip="隐藏指定的自定义标签">Hide</a> &emsp;
            <a id="test_ctag_get"  href="javascript:call(test_ctag_get)" class="tip-hotspot" data-tip="获取指定的自定义标签信息">Get</a> &emsp;
        </div>

        <div id="a_Polyline" >
            <img width="24" height="24" src="images/polyline.png" /><strong>Polyline</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Polyline.html" target="_blank">API帮助</a> &emsp;
            <a id="test_polyline_add"  href="javascript:call(test_polyline_add)" class="tip-hotspot" data-tip="添加Polyline">Add</a> &emsp;
            <a id="test_polyline_update"  href="javascript:call(test_polyline_update)" class="tip-hotspot" data-tip="修改Polyline">Update</a> &emsp;
            <a id="test_polyline_delete"  href="javascript:call(test_polyline_delete)" class="tip-hotspot" data-tip="删除Polyline">Delete</a> &emsp;
            <a id="test_polyline_clear"  href="javascript:call(test_polyline_clear)" class="tip-hotspot" data-tip="清空Polyline">Clear</a> &emsp;
            <a id="test_polyline_focus"  href="javascript:call(test_polyline_focus)" class="tip-hotspot" data-tip="定位Polyline">Focus</a>  &emsp;
            <a id="test_polyline_show"  href="javascript:call(test_polyline_show)" class="tip-hotspot" data-tip="显示指定的Polyline">Show</a> &emsp;
            <a id="test_polyline_showAll"  href="javascript:call(test_polyline_showAll)" class="tip-hotspot" data-tip="显示所有的Polyline">ShowAll</a> &emsp;
            <a id="test_polyline_hide"  href="javascript:call(test_polyline_hide)" class="tip-hotspot" data-tip="隐藏指定的Polyline">Hide</a> &emsp;
            <a id="test_polyline_hideAll"  href="javascript:call(test_polyline_hideAll)" class="tip-hotspot" data-tip="隐藏所有的Polyline">HideAll</a> &emsp;
            <a id="test_polyline_get"  href="javascript:call(test_polyline_get)" class="tip-hotspot" data-tip="获取指定的Polyline信息">Get</a><br><br> &emsp;

            <font color="#555">属性修改测试：</font><br><br>&emsp;
            <a id="test_polyline_setCoordinates"  href="javascript:call(test_polyline_setCoordinates)"> <font color="#555">设置坐标值：</font>setCoordinates</a><br>&emsp;
            <a id="test_polyline_setStyle"  href="javascript:call(test_polyline_setStyle)"> <font color="#555">设置新的样式：</font>setStyle</a><br> &emsp;
            <a id="test_polyline_setThickness"  href="javascript:call(test_polyline_setThickness)"> <font color="#555">设置新的厚度：</font>setThickness</a><br> &emsp;
            <a id="test_polyline_setColor"  href="javascript:call(test_polyline_setColor)"> <font color="#555">设置新的颜色值：</font>setColor</a><br><br> &emsp;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
            <a id="test_polyline_setFlowRate"  href="javascript:call(test_polyline_setFlowRate)"> <font color="#555">设置新的流速：</font>setFlowRate<br> &emsp;
            <a id="test_polyline_setBrightness"  href="javascript:call(test_polyline_setBrightness)"> <font color="#555">设置新的亮度：</font>setBrightness <br>&emsp;
            <a id="test_polyline_setShape"  href="javascript:call(test_polyline_setShape)"> <font color="#555">设置新的形状：</font>setShape<br> &emsp;
            <a id="test_polyline_setDepthTest"  href="javascript:call(test_polyline_setDepthTest)"> <font color="#555">设置是否做深度检测：</font>setDepthTest<br>&emsp;
            <a id="test_polyline_setViewHeightRange"  href="javascript:call(test_polyline_setViewHeightRange)" class="tip-hotspot" data-tip="设置可视高度范围"><font color="#555">设置可视高度范围：</font>SetViewHeightRange</a>&emsp;
            
        </div>

        <div id="a_ODLine" >
            <img width="24" height="24" src="images/odline.png" /><strong>ODLine</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/odline.html" target="_blank">API帮助</a> &emsp;
            <a id="test_odline_add"  href="javascript:call(test_odline_add)" class="tip-hotspot" data-tip="添加ODLine">Add</a> &emsp;
            <a id="test_odline_update"  href="javascript:call(test_odline_update)" class="tip-hotspot" data-tip="修改ODLine">Update</a> &emsp;
            <a id="test_odline_delete"  href="javascript:call(test_odline_delete)" class="tip-hotspot" data-tip="删除指定的ODLine">Delete</a> &emsp;
            <a id="test_odline_clear"  href="javascript:call(test_odline_clear)" class="tip-hotspot" data-tip="清空所有的ODLine">Clear</a> &emsp;
            <a id="test_odline_focus"  href="javascript:call(test_odline_focus)" class="tip-hotspot" data-tip="定位ODLine">Focus</a>  &emsp;
            <a id="test_odline_show"  href="javascript:call(test_odline_show)" class="tip-hotspot" data-tip="显示指定的ODLine">Show</a> &emsp;
            <a id="test_odline_showAll"  href="javascript:call(test_odline_showAll)" class="tip-hotspot" data-tip="显示所有的ODLine">ShowAll</a> &emsp;
            <a id="test_odline_hide"  href="javascript:call(test_odline_hide)" class="tip-hotspot" data-tip="隐藏指定的ODLine">Hide</a> &emsp;
            <a id="test_odline_hideAll"  href="javascript:call(test_odline_hideAll)" class="tip-hotspot" data-tip="隐藏所有的ODLine">HideAll</a> &emsp;
            <a id="test_odline_get"  href="javascript:call(test_odline_get)" class="tip-hotspot" data-tip="获取指定的ODLine信息">Get</a> &emsp;
        </div>

        <div id="a_Polygon" >
            <img width="24" height="24" src="images/polygon.png" /><strong>Polygon</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Polygon.html" target="_blank">API帮助</a> &emsp;
            <a id="test_polygon_add"  href="javascript:call(test_polygon_add)" class="tip-hotspot" data-tip="添加Polygon">Add</a> &emsp;
            <a id="test_polygon_update"  href="javascript:call(test_polygon_update)" class="tip-hotspot" data-tip="修改Polygon">Update</a> &emsp;
            <a id="test_polygon_delete"  href="javascript:call(test_polygon_delete)" class="tip-hotspot" data-tip="删除Polygon">Delete</a> &emsp;
            <a id="test_polygon_clear"  href="javascript:call(test_polygon_clear)" class="tip-hotspot" data-tip="清空Polygon">Clear</a> &emsp;
            <a id="test_polygon_focus"  href="javascript:call(test_polygon_focus)" class="tip-hotspot" data-tip="定位Polygon">Focus</a>  &emsp;
            <a id="test_polygon_show"  href="javascript:call(test_polygon_show)" class="tip-hotspot" data-tip="显示Polygon">Show</a> &emsp;
            <a id="test_polygon_hide"  href="javascript:call(test_polygon_hide)" class="tip-hotspot" data-tip="隐藏Polygon">Hide</a> &emsp;
            <a id="test_polygon_highlight"  href="javascript:call(test_polygon_highlight)" class="tip-hotspot" data-tip="高亮Polygon">Highlight</a> &emsp;
            <a id="test_polygon_stophighlight"  href="javascript:call(test_polygon_stophighlight)" class="tip-hotspot" data-tip="取消高亮Polygon">StopHighlight</a> &emsp;
            <a id="test_polygon_get"  href="javascript:call(test_polygon_get)" class="tip-hotspot" data-tip="获取Polygon信息">Get</a> &emsp;

            <a id="test_polygon_setViewHeightRange"  href="javascript:call(test_polygon_setViewHeightRange)" class="tip-hotspot" data-tip="设置可视高度范围">SetViewHeightRange</a>&emsp;
            
        </div>

        <div id="a_Polygon3D" >
            <img width="24" height="24" src="images/polygon3d.png" /><strong>Polygon3D</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Polygon3D.html" target="_blank">API帮助</a> &emsp;
            <a id="test_polygon3d_add"  href="javascript:call(test_polygon3d_add)" class="tip-hotspot" data-tip="添加Polygon3D">Add</a> &emsp;
            <a id="test_polygon3d_update"  href="javascript:call(test_polygon3d_update)" class="tip-hotspot" data-tip="修改Polygon3D">Update</a>  &emsp;
            <a id="test_polygon3d_delete"  href="javascript:call(test_polygon3d_delete)" class="tip-hotspot" data-tip="删除Polygon3D">Delete</a> &emsp;
            <a id="test_polygon3d_clear"  href="javascript:call(test_polygon3d_clear)" class="tip-hotspot" data-tip="清空Polygon3D">Clear</a> &emsp;
            <a id="test_polygon3d_focus"  href="javascript:call(test_polygon3d_focus)" class="tip-hotspot" data-tip="定位Polygon3D">Focus</a> &emsp;
            <a id="test_polygon3d_show"  href="javascript:call(test_polygon3d_show)" class="tip-hotspot" data-tip="显示Polygon3D">Show</a>  &emsp;
            <a id="test_polygon3d_hide"  href="javascript:call(test_polygon3d_hide)" class="tip-hotspot" data-tip="隐藏Polygon3D">Hide</a> &emsp;

            <a id="test_polygon3d_showAll"  href="javascript:call(test_polygon3d_showAll)" class="tip-hotspot" data-tip="显示所有Polygon3D">ShowAll</a>  &emsp;
            <a id="test_polygon3d_hideAll"  href="javascript:call(test_polygon3d_hideAll)" class="tip-hotspot" data-tip="隐藏所有Polygon3D">HideAll</a> &emsp;

            <a id="test_polygon3d_highlight"  href="javascript:call(test_polygon3d_highlight)" class="tip-hotspot" data-tip="高亮Polygon3D">Highlight</a> &emsp;
            <a id="test_polygon3d_stopHighlight"  href="javascript:call(test_polygon3d_stopHighlight)" class="tip-hotspot" data-tip="停止高亮Polygon3D">StopHighlight</a> &emsp;

            <a id="test_polygon3d_glow"  href="javascript:call(test_polygon3d_glow)" class="tip-hotspot" data-tip="闪烁Polygon3D">Glow</a> &emsp;
            <a id="test_polygon3d_stopGlow"  href="javascript:call(test_polygon3d_stopGlow)" class="tip-hotspot" data-tip="停止闪烁Polygon3D">StopGlow</a> &emsp;

            <a id="test_polygon3d_get"  href="javascript:call(test_polygon3d_get)" class="tip-hotspot" data-tip="获取Polygon3D信息">Get</a> &emsp;

            <a id="test_polygon3d_enableClip"  href="javascript:call(test_polygon3d_enableClip)" title="设置Polygon3D的剖切支持">EnableClip</a> &emsp;
            <a id="test_polygon3d_disableClip"  href="javascript:call(test_polygon3d_disableClip)" title="禁止Polygon3D的剖切支持：">DisableClip</a> &emsp;
            <a id="test_polygon3d_setViewHeightRange"  href="javascript:call(test_polygon3d_setViewHeightRange)" class="tip-hotspot" data-tip="设置可视高度范围">SetViewHeightRange</a>&emsp;
          
        </div>

        <div id="a_ShapeFileLayer" >
            <img width="24" height="24" src="images/misc.png" /><strong>ShapeFileLayer</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/ShapeFileLayer.html" target="_blank">API帮助</a> &emsp;
            <a id="test_shapeFile_add"  href="javascript:call(test_shapeFile_add)" class="tip-hotspot" data-tip="添加ShapeFileLayer">Add</a> &emsp;
            <a id="test_shapeFile_update"  href="javascript:call(test_shapeFile_update)" class="tip-hotspot" data-tip="修改ShapeFileLayer">Update</a> &emsp;
            <a id="test_shapeFile_delete"  href="javascript:call(test_shapeFile_delete)" class="tip-hotspot" data-tip="删除ShapeFileLayer">Delete</a> &emsp;
            <a id="test_shapeFile_clear"  href="javascript:call(test_shapeFile_clear)" class="tip-hotspot" data-tip="清空ShapeFileLayer">Clear</a> &emsp;
            <a id="test_shapeFile_focus"  href="javascript:call(test_shapeFile_focus)" class="tip-hotspot" data-tip="定位ShapeFileLayer">Focus</a>  &emsp;
            <a id="test_shapeFile_show"  href="javascript:call(test_shapeFile_show)" class="tip-hotspot" data-tip="显示ShapeFileLayer">Show</a> &emsp;
            <a id="test_shapeFile_hide"  href="javascript:call(test_shapeFile_hide)" class="tip-hotspot" data-tip="隐藏ShapeFileLayer">Hide</a> &emsp;
            <a id="test_shapeFile_showAll"  href="javascript:call(test_shapeFile_showAll)" class="tip-hotspot" data-tip="显示全部ShapeFileLayer">ShowAll</a> &emsp;
            <a id="test_shapeFile_hideAll"  href="javascript:call(test_shapeFile_hideAll)" class="tip-hotspot" data-tip="隐藏全部ShapeFileLayer">HideAll</a> &emsp;
            <a id="test_shapeFile_open"  href="javascript:call(test_shapeFile_open)" class="tip-hotspot" data-tip="打开ShapeFileLayer">Open</a> &emsp;
            <a id="test_shapeFile_get"  href="javascript:call(test_shapeFile_get)" class="tip-hotspot" data-tip="获取ShapeFileLayer信息">Get</a> &emsp;

            <br><br>&emsp;&nbsp;<b>ShapeFile要素区域操作：</b><br><br>&emsp;
            <a id="test_shapeFile_highlightFeature"  href="javascript:call(test_shapeFile_highlightFeature)"> <font color="#555">高亮ShapeFileLayer内部单个要素区域：</font>HighlightFeature</a><br>&emsp;
            <a id="test_shapeFile_stopHighlightFeature"  href="javascript:call(test_shapeFile_stopHighlightFeature)"> <font color="#555">取消高亮ShapeFileLayer内部单个要素区域：</font>StopHighlightFeature</a><br>&emsp;
            <a id="test_shapeFile_highlightFeatures"  href="javascript:call(test_shapeFile_highlightFeatures)"> <font color="#555">高亮ShapeFileLayer内部多个要素区域：</font>HighlightFeatures</a><br>&emsp;
            <a id="test_shapeFile_stopHighlightFeatures"  href="javascript:call(test_shapeFile_stopHighlightFeatures)"> <font color="#555">取消高亮ShapeFileLayer内部多个要素区域：</font>StopHighlightFeatures</a><br>&emsp;
            <a id="test_shapeFile_focusFeature"  href="javascript:call(test_shapeFile_focusFeature)"> <font color="#555">定位ShapeFileLayer内部某个要素区域：</font>FocusFeature</a><br>&emsp;
            <a id="test_shapeFile_getFeature"  href="javascript:call(test_shapeFile_getFeature)"> <font color="#555">查询ShapeFileLayer内部多个要素区域：</font>getFeature</a><br>&emsp;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
        </div>

        <div id="a_Antenna">
            <img width="24" height="24" src="images/antennaPattern.png" /><strong>Antenna</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/Antenna.html" target="_blank">API帮助</a>&emsp;
            <a id="test_Antenna_add"  href="javascript:call(test_Antenna_add)" class="tip-hotspot" data-tip="添加天线方向图">Add</a>&emsp;
            <a id="test_Antenna_update"  href="javascript:call(test_Antenna_update)" class="tip-hotspot" data-tip="修改天线方向图">Update</a>&emsp;
            <a id="test_Antenna_delete"  href="javascript:call(test_Antenna_delete)" class="tip-hotspot" data-tip="删除天线方向图">Delete</a>&emsp;
            <a id="test_Antenna_clear"  href="javascript:call(test_Antenna_clear)" class="tip-hotspot" data-tip="清空所有天线方向图">Clear</a>&emsp;
            <a id="test_Antenna_focus"  href="javascript:call(test_Antenna_focus)" class="tip-hotspot" data-tip="定位天线方向图">Focus</a>&emsp;
            <a id="test_Antenna_show"  href="javascript:call(test_Antenna_show)" class="tip-hotspot" data-tip="显示指定天线方向图">Show</a>&emsp;
            <a id="test_Antenna_hide"  href="javascript:call(test_Antenna_hide)" class="tip-hotspot" data-tip="隐藏指定天线方向图">Hide</a>&emsp;
            <a id="test_Antenna_get"  href="javascript:call(test_Antenna_get)" class="tip-hotspot" data-tip="获取指定天线方向图详细信息">Get</a><br><br>&emsp;
        </div>

        <div id="a_SignalWave">
             <img width="24" height="24" src="images/signalWave.png" /><strong>SignalWave</strong> &emsp;<a class='totop' href="javascript:toTop()"> ↑Top</a>
             <br> &emsp;
             <a href="doc/SignalWave.html" target="_blank">API Help</a> &emsp;
             <a id="test_signalWave_add"  href="javascript:call(test_signalWave_add)" class="tip-hotspot" data-tip="添加波束">Add</a> &emsp;
             <a id="test_signalWave_update"  href="javascript:call(test_signalWave_update)" class="tip-hotspot" data-tip="更新波束">Update</a> &emsp;
             <a id="test_signalWave_delete"  href="javascript:call(test_signalWave_delete)" class="tip-hotspot" data-tip="删除波束">Delete</a> &emsp;
             <a id="test_signalWave_clear"  href="javascript:call(test_signalWave_clear)" class="tip-hotspot" data-tip="清空波束">Clear</a> &emsp;
             <a id="test_signalWave_focus"  href="javascript:call(test_signalWave_focus)" class="tip-hotspot" data-tip="定位波束">Focus</a> &emsp;
             <a id="test_signalWave_show"  href="javascript:call(test_signalWave_show)" class="tip-hotspot" data-tip="显示波束">Show</a> &emsp;
             <a id="test_signalWave_hide"  href="javascript:call(test_signalWave_hide)" class="tip-hotspot" data-tip="隐藏波束">Hide</a> &emsp;
             <a id="test_signalWave_get"  href="javascript:call(test_signalWave_get)" class="tip-hotspot" data-tip="查询波束">Get</a> &emsp;
         </div>

         <div id="a_HydroDynamic1D">
            <img width="24" height="24" src="images/river.png" /><strong>HydroDynamic1D</strong> &emsp;<a class='totop' href="javascript:toTop()"> ↑Top</a>
            <br> &emsp;
            <a href="doc/HydroDynamic1D.html" target="_blank">API Help</a> &emsp;
            <a id="test_hydrodynamic1d_add"  href="javascript:call(test_hydrodynamic1d_add)" class="tip-hotspot" data-tip="添加一维水动力模型">Add</a> &emsp;
            <a id="test_hydrodynamic1d_update"  href="javascript:call(test_hydrodynamic1d_update)" class="tip-hotspot" data-tip="更新一维水动力模型">Update</a> &emsp;
            <a id="test_hydrodynamic1d_delete"  href="javascript:call(test_hydrodynamic1d_delete)" class="tip-hotspot" data-tip="删除一维水动力模型">Delete</a> &emsp;
            <a id="test_hydrodynamic1d_clear"  href="javascript:call(test_hydrodynamic1d_clear)" class="tip-hotspot" data-tip="清空一维水动力模型">Clear</a> &emsp;
            <a id="test_hydrodynamic1d_focus"  href="javascript:call(test_hydrodynamic1d_focus)" class="tip-hotspot" data-tip="定位一维水动力模型">Focus</a> &emsp;
            <a id="test_hydrodynamic1d_show"  href="javascript:call(test_hydrodynamic1d_show)" class="tip-hotspot" data-tip="显示一维水动力模型">Show</a> &emsp;
            <a id="test_hydrodynamic1d_hide"  href="javascript:call(test_hydrodynamic1d_hide)" class="tip-hotspot" data-tip="隐藏一维水动力模型">Hide</a> &emsp;
            <a id="test_hydrodynamic1d_get"  href="javascript:call(test_hydrodynamic1d_get)" class="tip-hotspot" data-tip="查询一维水动力模型">Get</a> &emsp;
            
        </div>

        
        <div id="a_HydroDynamic2D" >
            <img width="24" height="24" src="images/hydrodynamicModel.png" /><strong>HydroDynamic2D</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/HydroDynamic2D.html" target="_blank">API帮助</a>&emsp;
           
            <!--
            <a id="test_hydrodynamic2d_add_new_tif"  href="javascript:call(test_hydrodynamic2d_add_new_tif)" class="tip-hotspot" data-tip="添加二维水动力模型">AddByTif</a>&emsp;
            <a id="test_hydrodynamic2d_add_new_shp"  href="javascript:call(test_hydrodynamic2d_add_new_shp)" class="tip-hotspot" data-tip="添加二维水动力模型-热力">AddByShp</a>&emsp;
            -->

            <a id="test_hydrodynamic2d_add_new_shp_clip_water"  href="javascript:call(test_hydrodynamic2d_add_new_shp_clip_water)" class="tip-hotspot" data-tip="添加二维水动力模型-真实水">AddByShp(水面)</a>&emsp;
          
            <a id="test_hydrodynamic2d_add_new_shp_clip_heat"  href="javascript:call(test_hydrodynamic2d_add_new_shp_clip_heat)" class="tip-hotspot" data-tip="添加二维水动力模型-热力">AddByShp(热力)</a>&emsp;

            <a id="test_hydrodynamic2d_add_new_shp_clip_flow"  href="javascript:call(test_hydrodynamic2d_add_new_shp_clip_flow)" class="tip-hotspot" data-tip="添加二维水动力模型-流场">AddByShp(流场)</a>&emsp;

            

            <a id="test_hydrodynamic2d_update_new"  href="javascript:call(test_hydrodynamic2d_update_new)" class="tip-hotspot" data-tip="修改二维水动力模型">Update</a>&emsp;
            <a id="test_hydrodynamic2d_delete_new"  href="javascript:call(test_hydrodynamic2d_delete_new)" class="tip-hotspot" data-tip="删除二维水动力模型">Delete</a>&emsp;
            <a id="test_hydrodynamic2d_clear_new"  href="javascript:call(test_hydrodynamic2d_clear_new)" class="tip-hotspot" data-tip="清空所有二维水动力模型">Clear</a>&emsp;
            <a id="test_hydrodynamic2d_focus_new"  href="javascript:call(test_hydrodynamic2d_focus_new)" class="tip-hotspot" data-tip="定位二维水动力模型">Focus</a>&emsp;
            <a id="test_hydrodynamic2d_show_new"  href="javascript:call(test_hydrodynamic2d_show_new)" class="tip-hotspot" data-tip="显示指定二维水动力模型">Show</a>&emsp;
            <a id="test_hydrodynamic2d_hide_new"  href="javascript:call(test_hydrodynamic2d_hide_new)" class="tip-hotspot" data-tip="隐藏指定二维水动力模型">Hide</a>&emsp;
            <a id="test_hydrodynamic2d_get_new"  href="javascript:call(test_hydrodynamic2d_get_new)" class="tip-hotspot" data-tip="获取二维水动力模型信息">Get</a><br>&emsp;
        </div>


        <div id="a_GeoJSONLayer" >
            <img width="24" height="24" src="images/geojson.png" /><strong>GeoJSONLayer</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/GeoJSONLayer.html" target="_blank">API帮助</a> &emsp;

            
            <a id="test_geoJSONLayer_load_point_json"  href="javascript:call(test_geoJSONLayer_load_point_json)" class="tip-hotspot" data-tip="简单渲染器-添加点">AddJson(simple-point)</a> &emsp;

            <a id="test_geoJSONLayer_load_point"  href="javascript:call(test_geoJSONLayer_load_point)" class="tip-hotspot" data-tip="简单渲染器-添加点">AddFile(simple-point)</a> &emsp;
            <a id="test_geoJSONLayer_load_polyline"  href="javascript:call(test_geoJSONLayer_load_polyline)" class="tip-hotspot" data-tip="简单渲染器-添加线">AddFile(simple-polyline)</a> &emsp;
            <a id="test_geoJSONLayer_load_polygon"  href="javascript:call(test_geoJSONLayer_load_polygon)" class="tip-hotspot" data-tip="简单渲染器-添加贴地面带文字标注">AddFile(simple-polygon)</a> &emsp;

            <a id="test_geoJSONLayer_load_unique"  href="javascript:call(test_geoJSONLayer_load_unique)" class="tip-hotspot" data-tip="唯一值渲染器">AddFile(unique)</a> &emsp;
            <a id="test_geoJSONLayer_load_class"  href="javascript:call(test_geoJSONLayer_load_class)" class="tip-hotspot" data-tip="分类渲染器">AddFile(class)</a> &emsp;

            <a id="test_geoJSONLayer_load_visible"  href="javascript:call(test_geoJSONLayer_load_visible)" class="tip-hotspot" data-tip="可见性渲染器">AddFile(visible)</a> &emsp;

            <a id="test_geoJSONLayer_load_materials"  href="javascript:call(test_geoJSONLayer_load_materials)" class="tip-hotspot" data-tip="自定义材质渲染器">AddFile(materials)</a> &emsp;


            <a id="test_geoJSONLayer_update"  href="javascript:call(test_geoJSONLayer_update)" class="tip-hotspot" data-tip="更新GeoJSONLayer">Update</a> &emsp;

            <a id="test_geoJSONLayer_focus"  href="javascript:call(test_geoJSONLayer_focus)" class="tip-hotspot" data-tip="定位GeoJSONLayer">Focus</a>&emsp;

            <a id="test_geoJSONLayer_hide"  href="javascript:call(test_geoJSONLayer_hide)" class="tip-hotspot" data-tip="隐藏GeoJSONLayer">Hide</a> &emsp;
            <a id="test_geoJSONLayer_show"  href="javascript:call(test_geoJSONLayer_show)" class="tip-hotspot" data-tip="显示GeoJSONLayer">Show</a> &emsp;
            <a id="test_geoJSONLayer_delete"  href="javascript:call(test_geoJSONLayer_delete)" class="tip-hotspot" data-tip="删除GeoJSONLayer">Delete</a> &emsp;
            <a id="test_geoJSONLayer_clear"  href="javascript:call(test_geoJSONLayer_clear)" class="tip-hotspot" data-tip="清空GeoJSONLayer">Clear</a> &emsp;

            <a id="test_geoJSONLayer_setViewHeightRange"  href="javascript:call(test_geoJSONLayer_setViewHeightRange)" class="tip-hotspot" data-tip="设置可视高度范围">SetViewHeightRange</a>&emsp;
            

            <br><br>&emsp;&nbsp;<b>GeoJSONLayer要素区域操作：</b><br><br>&emsp;
            <a id="test_geoJSONLayer_highlightFeature"  href="javascript:call(test_geoJSONLayer_highlightFeature)"> <font color="#555">高亮GeoJSONLayer内部单个要素区域：</font>HighlightFeature</a><br>&emsp;
            <a id="test_geoJSONLayer_stopHighlightFeature"  href="javascript:call(test_geoJSONLayer_stopHighlightFeature)"> <font color="#555">取消高亮GeoJSONLayer内部单个要素区域：</font>StopHighlightFeature</a><br>&emsp;
            <a id="test_geoJSONLayer_highlightFeatures"  href="javascript:call(test_geoJSONLayer_highlightFeatures)"> <font color="#555">高亮GeoJSONLayer内部多个要素区域：</font>HighlightFeatures</a><br>&emsp;
            <a id="test_geoJSONLayer_stopHighlightFeatures"  href="javascript:call(test_geoJSONLayer_stopHighlightFeatures)"> <font color="#555">取消高亮GeoJSONLayer内部多个要素区域：</font>StopHighlightFeatures</a><br>&emsp;
            <a id="test_geoJSONLayer_stopAllHighlightFeaturesById"  href="javascript:call(test_geoJSONLayer_stopAllHighlightFeaturesById)"> <font color="#555">取消高亮GeoJSONLayer内部所有要素区域：</font>StopAllHighlightFeaturesById</a><br>&emsp;
            <a id="test_geoJSONLayer_focusFeature"  href="javascript:call(test_geoJSONLayer_focusFeature)"> <font color="#555">定位GeoJSONLayer内部某个要素区域：</font>FocusFeature</a><br>&emsp;
    
        </div>

        <div id="a_HeatMap">
            <img width="24" height="24" src="images/heatmap.png" /><strong>HeatMap</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/HeatMap.html" target="_blank">API帮助</a> &emsp;
            <a id="test_heatmap_add1"  href="javascript:call(test_heatmap_add1)" class="tip-hotspot" data-tip="根据热力点构建HeatMap">AddByPoints</a> &emsp;
            <a id="test_heatmap_update"  href="javascript:call(test_heatmap_update)" class="tip-hotspot" data-tip="修改HeatMap">UpdateAddByPoints</a> &emsp;

            <a id="test_heatmap_add2"  href="javascript:call(test_heatmap_add2)" class="tip-hotspot" data-tip="添加自定义颜色HeatMap">AddByPoints(CustomColor)</a> &emsp;
            <a id="test_heatmap_add3"  href="javascript:call(test_heatmap_add3)" class="tip-hotspot" data-tip="添加自定义样式HeatMap">AddByPoints(CustomStyle)</a> &emsp;
           

            <a id="test_heatmap_add5"  href="javascript:call(test_heatmap_add5)" class="tip-hotspot" data-tip="添加HeatMap(从tif文件构建)">Add(tifFile)</a> &emsp;
            <a id="test_heatmap_add6"  href="javascript:call(test_heatmap_add6)" class="tip-hotspot" data-tip="添加HeatMap贴地(从tif文件构建)">Add(tifFile-onTerrain)</a> &emsp;

            <a id="test_heatmap_delete"  href="javascript:call(test_heatmap_delete)" class="tip-hotspot" data-tip="删除HeatMap">Delete</a> &emsp;
            <a id="test_heatmap_clear"  href="javascript:call(test_heatmap_clear)" class="tip-hotspot" data-tip="清空HeatMap">Clear</a> &emsp;
            <a id="test_heatmap_focus"  href="javascript:call(test_heatmap_focus)" class="tip-hotspot" data-tip="定位HeatMap">Focus</a> &emsp;
            <a id="test_heatmap_show"  href="javascript:call(test_heatmap_show)" class="tip-hotspot" data-tip="显示HeatMap">Show</a> &emsp;
            <a id="test_heatmap_hide"  href="javascript:call(test_heatmap_hide)" class="tip-hotspot" data-tip="隐藏HeatMap">Hide</a> &emsp;
            <a id="test_heatmap_get"  href="javascript:call(test_heatmap_get)" class="tip-hotspot" data-tip="获取HeatMap">Get</a> &emsp;
        </div>

        <div id="a_HeatMap3D" >
            <img width="24" height="24" src="images/heatmap3d.png" /><strong>HeatMap3D</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/HeatMap3D.html" target="_blank">API帮助</a> &emsp;
            
            
            <a id="test_heatmap3d_addByImages"  href="javascript:call(test_heatmap3d_addByImages)" class="tip-hotspot" data-tip="根据16张空间图片构建HeatMap3D">AddByImages</a> &emsp;
            
            <a id="test_heatmap3d_addByHeatPoints"  href="javascript:call(test_heatmap3d_addByHeatPoints)" class="tip-hotspot" data-tip="根据离散点对应的热力值构建HeatMap3D">AddByHeatPoints</a> &emsp;

            <a id="test_heatmap3d_addHeatPointsToBox"  href="javascript:call(test_heatmap3d_addHeatPointsToBox)" class="tip-hotspot" data-tip="往HeatMap3D对象内添加离散热力点">AddHeatPointsToBox</a> &emsp;

            <a id="test_heatmap3d_addByVoxels"  href="javascript:call(test_heatmap3d_addByVoxels)" class="tip-hotspot" data-tip="根据空间体素的热力值构建HeatMap3D">AddByVoxels</a> &emsp;
            
            <a id="test_heatmap3d_addBySparseVoxels"  href="javascript:call(test_heatmap3d_addBySparseVoxels)" class="tip-hotspot" data-tip="根据稀疏体素构建HeatMap3D">AddBySparseVoxels</a> &emsp;
            

            <a id="test_heatmap3d_setViewportVisible"  href="javascript:call(test_heatmap3d_setViewportVisible)" class="tip-hotspot" data-tip="设置HeatMap3D视口可见性">SetViewportVisible</a> &emsp;

            <!-- <a id="test_heatmap3d_add_addVoxels"  href="javascript:call(test_heatmap3d_add_addVoxels)" class="tip-hotspot" data-tip="往HeatMap3D对象内添加三维像素块">AddVoxels</a> &emsp; -->
            <!-- <a id="test_heatmap3d_clip"  href="javascript:call(test_heatmap3d_clip)" class="tip-hotspot" data-tip="动态剖切(仅对display=2盒子模式生效)">ClipTest</a> &emsp; -->
            
            <a id="test_heatmap3d_update"  href="javascript:call(test_heatmap3d_update)" class="tip-hotspot" data-tip="修改HeatMap3D">Update</a> &emsp;
            <a id="test_heatmap3d_delete"  href="javascript:call(test_heatmap3d_delete)" class="tip-hotspot" data-tip="删除HeatMap3D">Delete</a> &emsp;
            <a id="test_heatmap3d_clear"  href="javascript:call(test_heatmap3d_clear)" class="tip-hotspot" data-tip="清空HeatMap3D">Clear</a> &emsp;
            <a id="test_heatmap3d_focus"  href="javascript:call(test_heatmap3d_focus)" class="tip-hotspot" data-tip="定位HeatMap3D">Focus</a> &emsp;
            <a id="test_heatmap3d_show"  href="javascript:call(test_heatmap3d_show)" class="tip-hotspot" data-tip="显示HeatMap3D">Show</a> &emsp;
            <a id="test_heatmap3d_hide"  href="javascript:call(test_heatmap3d_hide)" class="tip-hotspot" data-tip="隐藏HeatMap3D">Hide</a> &emsp;
            <a id="test_heatmap3d_get"  href="javascript:call(test_heatmap3d_get)" class="tip-hotspot" data-tip="获取HeatMap3D">Get</a> &emsp;

            <a id="test_heatmap3d_queryVoxel"  href="javascript:call(test_heatmap3d_queryVoxel)" class="tip-hotspot" data-tip="查询HeatMap3D的体素信息">QueryVoxel</a> &emsp;
        </div>

        <div id="a_Beam" >
            <img width="24" height="24" src="images/beam.png" /><strong>Beam</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Beam.html" target="_blank">API帮助</a> &emsp;
            <a id="test_beam_add"  href="javascript:call(test_beam_add)" class="tip-hotspot" data-tip="添加Beam">Add</a> &emsp;
            <a id="test_beam_update"  href="javascript:call(test_beam_update)" class="tip-hotspot" data-tip="修改Beam">Update</a> &emsp;
            <a id="test_beam_delete"  href="javascript:call(test_beam_delete)" class="tip-hotspot" data-tip="删除Beam">Delete</a> &emsp;
            <a id="test_beam_clear"  href="javascript:call(test_beam_clear)" class="tip-hotspot" data-tip="清空Beam">Clear</a> &emsp;
            <a id="test_beam_focus"  href="javascript:call(test_beam_focus)" class="tip-hotspot" data-tip="定位Beam">Focus</a> &emsp;
            <a id="test_beam_get"  href="javascript:call(test_beam_get)" class="tip-hotspot" data-tip="获取Beam">Get</a> &emsp;
            <a id="test_beam_show"  href="javascript:call(test_beam_show)" class="tip-hotspot" data-tip="显示Beam">Show</a> &emsp;
            <a id="test_beam_hide"  href="javascript:call(test_beam_hide)" class="tip-hotspot" data-tip="隐藏Beam">Hide</a> &emsp;
            <a id="test_beam_showAll"  href="javascript:call(test_beam_showAll)" class="tip-hotspot" data-tip="显示所有Beam">ShowAll</a> &emsp;
            <a id="test_beam_hideAll"  href="javascript:call(test_beam_hideAll)" class="tip-hotspot" data-tip="隐藏所有Beam">HideAll</a> &emsp;

            <a id="test_beam_setThickness"  href="javascript:call(test_beam_setThickness)" class="tip-hotspot" data-tip="设置厚度">SetThickness</a> &emsp;
        </div>

        <div id="a_HighlightArea">
            <img width="24" height="24" src="images/hilightarea.png" /><strong>HighlightArea</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/HighlightArea.html" target="_blank">API帮助</a> &emsp;
            <a id="test_highlightArea_add"  href="javascript:call(test_highlightArea_add)" class="tip-hotspot" data-tip="添加高亮区">Add</a> &emsp;
            <a id="test_highlightArea_update"  href="javascript:call(test_highlightArea_update)" class="tip-hotspot" data-tip="修改高亮区">Update</a> &emsp;
            <a id="test_highlightArea_delete"  href="javascript:call(test_highlightArea_delete)" class="tip-hotspot" data-tip="删除高亮区">Delete</a> &emsp;
            <a id="test_highlightArea_clear"  href="javascript:call(test_highlightArea_clear)" class="tip-hotspot" data-tip="清空高亮区">Clear</a> &emsp;
            <a id="test_highlightArea_focus"  href="javascript:call(test_highlightArea_focus)" class="tip-hotspot" data-tip="定位高亮区">Focus</a> &emsp;
            <a id="test_highlightArea_show"  href="javascript:call(test_highlightArea_show)" class="tip-hotspot" data-tip="显示高亮区">Show</a> &emsp;
            <a id="test_highlightArea_hide"  href="javascript:call(test_highlightArea_hide)" class="tip-hotspot" data-tip="隐藏高亮区">Hide</a> &emsp;
            <a id="test_highlightArea_get"  href="javascript:call(test_highlightArea_get)" class="tip-hotspot" data-tip="获取高亮区">Get</a> &emsp;
        </div>

        <div id="a_RadiationPoint" >
            <img width="24" height="24" src="images/radiation.png" /><strong>RadiationPoint</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/RadiationPoint.html" target="_blank">API帮助</a> &emsp;
            <a id="test_radiationPoint_add"  href="javascript:call(test_radiationPoint_add)" class="tip-hotspot" data-tip="添加辐射圈">Add</a> &emsp;
            <a id="test_radiationPoint_update"  href="javascript:call(test_radiationPoint_update)" class="tip-hotspot" data-tip="修改辐射圈">Update</a> &emsp;
            <a id="test_radiationPoint_delete"  href="javascript:call(test_radiationPoint_delete)" class="tip-hotspot" data-tip="删除辐射圈">Delete</a> &emsp;
            <a id="test_radiationPoint_clear"  href="javascript:call(test_radiationPoint_clear)" class="tip-hotspot" data-tip="清空辐射圈">Clear</a> &emsp;
            <a id="test_radiationPoint_focus"  href="javascript:call(test_radiationPoint_focus)" class="tip-hotspot" data-tip="定位辐射圈">Focus</a>  &emsp;
            <a id="test_radiationPoint_focusAll"  href="javascript:call(test_radiationPoint_focusAll)" class="tip-hotspot" data-tip="定位所有辐射圈">FocusAll</a> &emsp;
            <a id="test_radiationPoint_show"  href="javascript:call(test_radiationPoint_show)" class="tip-hotspot" data-tip="显示辐射圈">Show</a> &emsp;
            <a id="test_radiationPoint_hide"  href="javascript:call(test_radiationPoint_hide)" class="tip-hotspot" data-tip="隐藏辐射圈">Hide</a>&emsp;
            <a id="test_radiationPoint_showAll"  href="javascript:call(test_radiationPoint_showAll)" class="tip-hotspot" data-tip="显示所有辐射圈">ShowAll</a> &emsp;
            <a id="test_radiationPoint_hideAll"  href="javascript:call(test_radiationPoint_hideAll)" class="tip-hotspot" data-tip="隐藏所有辐射圈">HideAll</a>&emsp;
            <a id="test_radiationPoint_get"  href="javascript:call(test_radiationPoint_get)" class="tip-hotspot" data-tip="获取辐射圈信息">Get</a> &emsp;
        </div>

        <div id="a_CustomMesh" >
            <img width="24" height="24" src="images/mesh.png" /><strong>CustomMesh</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/CustomMesh.html" target="_blank">API帮助</a> &emsp;
            <a id="test_customMesh_add"  href="javascript:call(test_customMesh_add)" class="tip-hotspot" data-tip="添加CustomMesh">Add</a> &emsp;
            <a id="test_customMesh_update"  href="javascript:call(test_customMesh_update)" class="tip-hotspot" data-tip="修改CustomMesh">Update</a> &emsp;
            <a id="test_customMesh_delete"  href="javascript:call(test_customMesh_delete)" class="tip-hotspot" data-tip="删除CustomMesh">Delete</a> &emsp;
            <a id="test_customMesh_clear"  href="javascript:call(test_customMesh_clear)" class="tip-hotspot" data-tip="清空CustomMesh">Clear</a> &emsp;
            <a id="test_customMesh_focus"  href="javascript:call(test_customMesh_focus)" class="tip-hotspot" data-tip="定位CustomMesh">Focus</a> &emsp;
            <a id="test_customMesh_show"  href="javascript:call(test_customMesh_show)" class="tip-hotspot" data-tip="显示CustomMesh">Show</a> &emsp;
            <a id="test_customMesh_hide"  href="javascript:call(test_customMesh_hide)" class="tip-hotspot" data-tip="隐藏CustomMesh">Hide</a> &emsp;
            <a id="test_customMesh_get"  href="javascript:call(test_customMesh_get)" class="tip-hotspot" data-tip="获取CustomMesh信息">Get</a> &emsp;
        </div>

        <div id="a_WaterMesh" >
            <img width="24" height="24" src="images/mesh.png" /><strong>WaterMesh</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/WaterMesh.html" target="_blank">API帮助</a> &emsp;
            <a id="test_waterMesh_add"  href="javascript:call(test_waterMesh_add)" class="tip-hotspot" data-tip="添加WaterMesh">Add</a> &emsp;
            <a id="test_waterMesh_update"  href="javascript:call(test_waterMesh_update)" class="tip-hotspot" data-tip="修改WaterMesh">Update</a> &emsp;
            <a id="test_waterMesh_delete"  href="javascript:call(test_waterMesh_delete)" class="tip-hotspot" data-tip="删除WaterMesh">Delete</a> &emsp;
            <a id="test_waterMesh_clear"  href="javascript:call(test_waterMesh_clear)" class="tip-hotspot" data-tip="清空WaterMesh">Clear</a> &emsp;
            <a id="test_waterMesh_focus"  href="javascript:call(test_waterMesh_focus)" class="tip-hotspot" data-tip="定位WaterMesh">Focus</a> &emsp;
            <a id="test_waterMesh_show"  href="javascript:call(test_waterMesh_show)" class="tip-hotspot" data-tip="显示WaterMesh">Show</a> &emsp;
            <a id="test_waterMesh_hide"  href="javascript:call(test_waterMesh_hide)" class="tip-hotspot" data-tip="隐藏WaterMesh">Hide</a> &emsp;
            <a id="test_waterMesh_get"  href="javascript:call(test_waterMesh_get)" class="tip-hotspot" data-tip="获取WaterMesh信息">Get</a> &emsp;
        </div>

        <div id="a_SplineMesh" >
            <img width="24" height="24" src="images/splineMesh.png" /><strong>SplineMesh</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/SplineMesh.html" target="_blank">API帮助</a> &emsp;
            <a id="test_splineMesh_add"  href="javascript:call(test_splineMesh_add)" class="tip-hotspot" data-tip="添加SplineMesh">Add</a> &emsp;
            <a id="test_splineMesh_update"  href="javascript:call(test_splineMesh_update)" class="tip-hotspot" data-tip="修改SplineMesh">Update</a> &emsp;
            <a id="test_splineMesh_delete"  href="javascript:call(test_splineMesh_delete)" class="tip-hotspot" data-tip="删除SplineMesh">Delete</a> &emsp;
            <a id="test_splineMesh_clear"  href="javascript:call(test_splineMesh_clear)" class="tip-hotspot" data-tip="清空SplineMesh">Clear</a> &emsp;
            <a id="test_splineMesh_focus"  href="javascript:call(test_splineMesh_focus)" class="tip-hotspot" data-tip="定位SplineMesh">Focus</a> &emsp;
            <a id="test_splineMesh_show"  href="javascript:call(test_splineMesh_show)" class="tip-hotspot" data-tip="显示SplineMesh">Show</a> &emsp;
            <a id="test_splineMesh_hide"  href="javascript:call(test_splineMesh_hide)" class="tip-hotspot" data-tip="隐藏SplineMesh">Hide</a> &emsp;
            <a id="test_splineMesh_get"  href="javascript:call(test_splineMesh_get)" class="tip-hotspot" data-tip="获取SplineMesh信息">Get</a> &emsp;
        
            <a id="test_splineMesh_getBPFunction"  href="javascript:call(test_splineMesh_getBPFunction)" class="tip-hotspot" data-tip="获取SplineMesh的蓝图函数">GetBPFunction</a> &emsp;
            <a id="test_splineMesh_callBPFunction"  href="javascript:call(test_splineMesh_callBPFunction)" class="tip-hotspot" data-tip="调用多个蓝图函数">CallBPFunction</a><br><br> &emsp;
            
        </div>

        <div id="a_WaterFlowField" >
            <img width="24" height="24" src="images/flowField.png" /><strong>WaterFlowField</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/WaterFlowField.html" target="_blank">API帮助</a>&emsp;
            <a id="test_waterflowField_add"  href="javascript:call(test_waterflowField_add)" class="tip-hotspot" data-tip="添加流场">Add</a>&emsp;
            <a id="test_waterflowField_update"  href="javascript:call(test_waterflowField_update)" class="tip-hotspot" data-tip="修改流场">Update</a>&emsp;
            <a id="test_waterflowField_delete"  href="javascript:call(test_waterflowField_delete)" class="tip-hotspot" data-tip="删除流场">Delete</a>&emsp;
            <a id="test_waterflowField_clear"  href="javascript:call(test_waterflowField_clear)" class="tip-hotspot" data-tip="清空所有流场">Clear</a>&emsp;
            <a id="test_waterflowField_focus"  href="javascript:call(test_waterflowField_focus)" class="tip-hotspot" data-tip="定位流场">Focus</a>&emsp;
            <a id="test_waterflowField_show"  href="javascript:call(test_waterflowField_show)" class="tip-hotspot" data-tip="显示指定流场">Show</a>&emsp;
            <a id="test_waterflowField_hide"  href="javascript:call(test_waterflowField_hide)" class="tip-hotspot" data-tip="隐藏指定流场">Hide</a>&emsp;
            <a id="test_waterflowField_get"  href="javascript:call(test_waterflowField_get)" class="tip-hotspot" data-tip="获取指定流场详细信息">Get</a><br><br>&emsp;
            <a id="test_waterflowField_setViewportVisible"  href="javascript:call(test_waterflowField_setViewportVisible)" class="tip-hotspot" data-tip="设置水流场视口可见性">SetViewportVisible</a> &emsp;

        </div>

        <div id="a_VectorField" >
            <img width="24" height="24" src="images/vectorField.png" /><strong>VectorField</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/VectorField.html" target="_blank">API帮助</a>&emsp;
            <a id="test_vectorField_add"  href="javascript:call(test_vectorField_add)" class="tip-hotspot" data-tip="添加向量场">Add</a>&emsp;
            <a id="test_vectorField_update"  href="javascript:call(test_vectorField_update)" class="tip-hotspot" data-tip="修改向量场">Update</a>&emsp;
            <a id="test_vectorField_delete"  href="javascript:call(test_vectorField_delete)" class="tip-hotspot" data-tip="删除向量场">Delete</a>&emsp;
            <a id="test_vectorField_clear"  href="javascript:call(test_vectorField_clear)" class="tip-hotspot" data-tip="清空所有向量场">Clear</a>&emsp;
            <a id="test_vectorField_focus"  href="javascript:call(test_vectorField_focus)" class="tip-hotspot" data-tip="定位向量场">Focus</a>&emsp;
            <a id="test_vectorField_show"  href="javascript:call(test_vectorField_show)" class="tip-hotspot" data-tip="显示指定向量场">Show</a>&emsp;
            <a id="test_vectorField_hide"  href="javascript:call(test_vectorField_hide)" class="tip-hotspot" data-tip="隐藏指定向量场">Hide</a>&emsp;
            <a id="test_vectorField_get"  href="javascript:call(test_vectorField_get)" class="tip-hotspot" data-tip="获取向量场详细信息">Get</a><br><br>&emsp;
            <a id="test_vectorField_setViewportVisible"  href="javascript:call(test_vectorField_setViewportVisible)" class="tip-hotspot" data-tip="设置向量场视口可见性">SetViewportVisible</a> &emsp;

        </div>

        <!--
        <div id="a_HydrodynamicModel2" >
            <img width="24" height="24" src="images/hydrodynamicModel.png" /><strong>HydrodynamicModel2</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/HydrodynamicModel.html" target="_blank">API帮助</a>&emsp;
            <a id="test_hydrodynamicModel_add"  href="javascript:call(test_hydrodynamicModel_add)" class="tip-hotspot" data-tip="添加二维水动力模型">Add</a>&emsp;
            <a id="test_hydrodynamicModel_update"  href="javascript:call(test_hydrodynamicModel_update)" class="tip-hotspot" data-tip="修改二维水动力模型">Update</a>&emsp;
            <a id="test_hydrodynamicModel_delete"  href="javascript:call(test_hydrodynamicModel_delete)" class="tip-hotspot" data-tip="删除二维水动力模型">Delete</a>&emsp;
            <a id="test_hydrodynamicModel_clear"  href="javascript:call(test_hydrodynamicModel_clear)" class="tip-hotspot" data-tip="清空所有二维水动力模型">Clear</a>&emsp;
            <a id="test_hydrodynamicModel_focus"  href="javascript:call(test_hydrodynamicModel_focus)" class="tip-hotspot" data-tip="定位二维水动力模型">Focus</a>&emsp;
            <a id="test_hydrodynamicModel_show"  href="javascript:call(test_hydrodynamicModel_show)" class="tip-hotspot" data-tip="显示指定二维水动力模型">Show</a>&emsp;
            <a id="test_hydrodynamicModel_hide"  href="javascript:call(test_hydrodynamicModel_hide)" class="tip-hotspot" data-tip="隐藏指定二维水动力模型">Hide</a>&emsp;
            <a id="test_hydrodynamicModel_get"  href="javascript:call(test_hydrodynamicModel_get)" class="tip-hotspot" data-tip="获取二维水动力模型信息">Get</a><br><br>&emsp;

            <a id="test_hydrodynamicModel_setTime"  href="javascript:call(test_hydrodynamicModel_setTime)" class="tip-hotspot" data-tip="设置播放时刻">设置播放时刻: SetTime</a><br>&emsp;
            <a id="test_hydrodynamicModel_startPlay"  href="javascript:call(test_hydrodynamicModel_startPlay)" class="tip-hotspot" data-tip="开始播放">开始播放: StartPlay</a><br>&emsp;
            <a id="test_hydrodynamicModel_pause"  href="javascript:call(test_hydrodynamicModel_pause)" class="tip-hotspot" data-tip="暂停播放">暂停播放: Pause</a><br>&emsp;
            <a id="test_hydrodynamicModel_resume"  href="javascript:call(test_hydrodynamicModel_resume)" class="tip-hotspot" data-tip="恢复播放">恢复播放: Resume</a><br>&emsp;
            <a id="test_hydrodynamicModel_stopPlay"  href="javascript:call(test_hydrodynamicModel_stopPlay)" class="tip-hotspot" data-tip="停止播放">停止播放: StopPlay</a><br>&emsp;
        </div>
        -->

        <div id="a_CustomObject" >
            <img width="24" height="24" src="images/custom.png" /><strong>CustomObject</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/CustomObject.html" target="_blank">API帮助</a> &emsp;
            <a id="test_customObject_add"  href="javascript:call(test_customObject_add)" class="tip-hotspot" data-tip="添加CustomObject">Add</a> &emsp;
            <a id="test_customObject_update"  href="javascript:call(test_customObject_update)" class="tip-hotspot" data-tip="修改CustomObject">Update</a> &emsp;
            <a id="test_customObject_delete"  href="javascript:call(test_customObject_delete)" class="tip-hotspot" data-tip="删除CustomObject">Delete</a> &emsp;
            <a id="test_customObject_clear"  href="javascript:call(test_customObject_clear)" class="tip-hotspot" data-tip="清空CustomObject">Clear</a> &emsp;
            <a id="test_customObject_focus"  href="javascript:call(test_customObject_focus)" class="tip-hotspot" data-tip="定位CustomObject">Focus</a> &emsp;
            <a id="test_customObject_show"  href="javascript:call(test_customObject_show)" class="tip-hotspot" data-tip="显示CustomObject">Show</a> &emsp;
            <a id="test_customObject_hide"  href="javascript:call(test_customObject_hide)" class="tip-hotspot" data-tip="隐藏CustomObject">Hide</a> &emsp;

            <a id="test_customObject_showByGroupId"  href="javascript:call(test_customObject_showByGroupId)" class="tip-hotspot" data-tip="按分组id显示CustomObject">ShowByGroupId</a> &emsp;
            <a id="test_customObject_hideByGroupId"  href="javascript:call(test_customObject_hideByGroupId)" class="tip-hotspot" data-tip="按分组id隐藏CustomObject">HideByGroupId</a> &emsp;
            

            <a id="test_customObject_highlight"  href="javascript:call(test_customObject_highlight)" class="tip-hotspot" data-tip="高亮CustomObject">Highlight</a> &emsp;
            <a id="test_customObject_unhighlight"  href="javascript:call(test_customObject_unhighlight)" class="tip-hotspot" data-tip="取消高亮CustomObject">Unhighlight</a> &emsp;

            <a id="test_customObject_startGlow"  href="javascript:call(test_customObject_startGlow)" class="tip-hotspot" data-tip="闪烁CustomObject">Glow</a> &emsp;
            <a id="test_customObject_stopGlow"  href="javascript:call(test_customObject_stopGlow)" class="tip-hotspot" data-tip="停止闪烁CustomObject">StopGlow</a> &emsp;

            
            <a id="test_customObject_get"  href="javascript:call(test_customObject_get)" class="tip-hotspot" data-tip="获取CustomObject信息">Get</a> &emsp;
            <a id="test_customObject_addByTileLayer"  href="javascript:call(test_customObject_addByTileLayer)" class="tip-hotspot" data-tip="从TileLayer图层添加CustomObject对象">AddByTileLayer</a> &emsp;
            
            <a id="test_customObject_getBPFunction"  href="javascript:call(test_customObject_getBPFunction)" class="tip-hotspot" data-tip="查询CustomObject对象包含的蓝图函数信息">GetBPFunction</a> &emsp;
            <a id="test_customObject_callBatchFunction"  href="javascript:call(test_customObject_callBatchFunction)" class="tip-hotspot" data-tip="批量调用蓝图函数">CallBPFunction</a> &emsp;
        
            
            <a id="test_customObject_setRotation"  href="javascript:call(test_customObject_setRotation)" class="tip-hotspot" data-tip="设置场景旋转">SetRotation</a> &emsp;
            <a id="test_customObject_setLocalRotation"  href="javascript:call(test_customObject_setLocalRotation)" class="tip-hotspot" data-tip="设置CustomObject模型旋转">SetLocalRotation</a> &emsp;
            <a id="test_customObject_setPos"  href="javascript:call(test_customObject_setPos)" class="tip-hotspot" data-tip="设置CustomObject位置">SetLocation</a> &emsp;
            <a id="test_customObject_setSmoothTime"  href="javascript:call(test_customObject_setSmoothTime)" class="tip-hotspot" data-tip="设置CustomObject平滑运动插值时间">SetSmoothTime</a> &emsp;
            
            <a id="test_customObject_setScale"  href="javascript:call(test_customObject_setScale)" class="tip-hotspot" data-tip="设置CustomObject缩放">SetScale</a> &emsp;
            <a id="test_customObject_setSmoothMotion"  href="javascript:call(test_customObject_setSmoothMotion)" class="tip-hotspot" data-tip="设置平滑插值|跳跃">SetSmoothMotion</a> &emsp;
            <a id="test_customObject_setTintColor"  href="javascript:call(test_customObject_setTintColor)" class="tip-hotspot" data-tip="设置模型叠加颜色">SetTintColor</a> &emsp;

            <a id="test_customObject_overrideMaterial"  href="javascript:call(test_customObject_overrideMaterial)" class="tip-hotspot" data-tip="替换模型材质">OverrideMaterial</a> &emsp;
            <a id="test_customObject_restoreMaterial"  href="javascript:call(test_customObject_restoreMaterial)" class="tip-hotspot" data-tip="恢复模型材质">RestoreMaterial</a> &emsp;

            <a id="test_customObject_setViewportVisible"  href="javascript:call(test_customObject_setViewportVisible)" class="tip-hotspot" data-tip="设置多视口可见">SetViewportVisible</a> &emsp;

            <a id="test_customObject_startMove"  href="javascript:call(test_customObject_startMove)" class="tip-hotspot" data-tip="按轨迹路线移动">StartMove</a> &emsp;

            <a id="test_customObject_pause"  href="javascript:call(test_customObject_pause)" class="tip-hotspot" data-tip="暂停移动">Pause</a> &emsp;
            <a id="test_customObject_resume"  href="javascript:call(test_customObject_resume)" class="tip-hotspot" data-tip="恢复移动">Resume</a> &emsp;
            <a id="test_customObject_setMoveRate"  href="javascript:call(test_customObject_setMoveRate)" class="tip-hotspot" data-tip="设置移动倍速">SetMoveRate</a> &emsp;
            <a id="test_customObject_stop"  href="javascript:call(test_customObject_stop)" class="tip-hotspot" data-tip="停止移动">Stop</a> &emsp;

        
            <a id="test_customObject_MoveTo"  href="javascript:call(test_customObject_MoveTo)" class="tip-hotspot" data-tip="实时GPS移动">MoveTo</a> &emsp;

            <a id="test_marker_setAttachCustomObject"  href="javascript:call(test_marker_setAttachCustomObject)" class="tip-hotspot" data-tip="设置自定义对象贴合">setAttachCustomObject</a>&emsp;
            

        
        </div>


        <div id="a_Vehicle" >
            <img width="24" height="24" src="images/Vehicle.png" /><strong>Vehicle</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Vehicle.html" target="_blank">API帮助</a> &emsp;
            <a id="test_vehicle_add"  href="javascript:call(test_vehicle_add)" class="tip-hotspot" data-tip="添加Vehicle">Add</a> &emsp;
            
            <a id="test_vehicle_addWayPoint"  href="javascript:call(test_vehicle_addWayPoint)" class="tip-hotspot" data-tip="设置Vehicle路径点">SetWayPoint</a> &emsp;

            <a id="test_vehicle_moveTo"  href="javascript:call(test_vehicle_moveTo)" class="tip-hotspot" data-tip="设置Vehicle实时移动路径点">MoveTo</a> &emsp;

            <a id="test_vehicle_start"  href="javascript:call(test_vehicle_start)" class="tip-hotspot" data-tip="启动载具运动">Start</a> &emsp;
            <a id="test_vehicle_pause"  href="javascript:call(test_vehicle_pause)" class="tip-hotspot" data-tip="暂停载具运动">Pause</a> &emsp;
            <a id="test_vehicle_resume"  href="javascript:call(test_vehicle_resume)" class="tip-hotspot" data-tip="恢复载具运动">Resume</a> &emsp;
            <a id="test_vehicle_stop"  href="javascript:call(test_vehicle_stop)" class="tip-hotspot" data-tip="停止载具运动">Stop</a> &emsp;

            <a id="test_vehicle_get"  href="javascript:call(test_vehicle_get)" class="tip-hotspot" data-tip="查询Vehicle">Get</a> &emsp;
            <a id="test_vehicle_update"  href="javascript:call(test_vehicle_update)" class="tip-hotspot" data-tip="修改Vehicle">Update</a> &emsp;
            <a id="test_vehicle_delete"  href="javascript:call(test_vehicle_delete)" class="tip-hotspot" data-tip="删除Vehicle">Delete</a> &emsp;
            <a id="test_vehicle_clear"  href="javascript:call(test_vehicle_clear)" class="tip-hotspot" data-tip="清空Vehicle">Clear</a> &emsp;
            <a id="test_vehicle_focus"  href="javascript:call(test_vehicle_focus)" class="tip-hotspot" data-tip="定位Vehicle">Focus</a> &emsp;
            <a id="test_vehicle_cancelFocus"  href="javascript:call(test_vehicle_cancelFocus)" class="tip-hotspot" data-tip="取消自动跟随">CancelFollow</a> &emsp;
            
            <a id="test_vehicle_show"  href="javascript:call(test_vehicle_show)" class="tip-hotspot" data-tip="显示Vehicle">Show</a> &emsp;
            <a id="test_vehicle_hide"  href="javascript:call(test_vehicle_hide)" class="tip-hotspot" data-tip="隐藏Vehicle">Hide</a> &emsp;

            <a id="test_marker_setAttachVehicle"  href="javascript:call(test_marker_setAttachVehicle)" class="tip-hotspot" data-tip="设置载具贴合">setAttachVehicle</a>&emsp;
            
        </div>



        <div id="a_Vehicle2" >
            <img width="24" height="24" src="images/Vehicle2.png" /><strong>Vehicle2</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Vehicle2.html" target="_blank">API帮助</a> &emsp;
            <a id="test_vehicle2_add"  href="javascript:call(test_vehicle2_add)" class="tip-hotspot" data-tip="添加Vehicle">Add</a> &emsp;
            <a id="test_vehicle2_update"  href="javascript:call(test_vehicle2_update)" class="tip-hotspot" data-tip="修改Vehicle">Update</a> &emsp;
         
            <a id="test_vehicle2_moveTo"  href="javascript:call(test_vehicle2_moveTo)" class="tip-hotspot" data-tip="设置Vehicle实时移动路径点">MoveTo</a> &emsp;

            <a id="test_vehicle2_get"  href="javascript:call(test_vehicle2_get)" class="tip-hotspot" data-tip="查询Vehicle">Get</a> &emsp;
           
            <a id="test_vehicle2_delete"  href="javascript:call(test_vehicle2_delete)" class="tip-hotspot" data-tip="删除Vehicle">Delete</a> &emsp;
            <a id="test_vehicle2_clear"  href="javascript:call(test_vehicle2_clear)" class="tip-hotspot" data-tip="清空Vehicle">Clear</a> &emsp;
            <a id="test_vehicle2_focus"  href="javascript:call(test_vehicle2_focus)" class="tip-hotspot" data-tip="定位Vehicle">Focus</a> &emsp;
            
            <a id="test_vehicle2_setFollow"  href="javascript:call(test_vehicle2_setFollow)" class="tip-hotspot" data-tip="设置自动跟随">SetFollow</a> &emsp;
            <a id="test_vehicle2_cancelFollow"  href="javascript:call(test_vehicle2_cancelFollow)" class="tip-hotspot" data-tip="取消自动跟随">CancelFollow</a> &emsp;
            
            <a id="test_vehicle2_show"  href="javascript:call(test_vehicle2_show)" class="tip-hotspot" data-tip="显示Vehicle">Show</a> &emsp;
            <a id="test_vehicle2_hide"  href="javascript:call(test_vehicle2_hide)" class="tip-hotspot" data-tip="隐藏Vehicle">Hide</a> &emsp;

            <a id="test_marker_setAttachVehicle2"  href="javascript:call(test_marker_setAttachVehicle2)" class="tip-hotspot" data-tip="设置载具2贴合">setAttachVehicle2</a>&emsp;
            
          </div>


        <div id="a_VideoProjection" >
            <img width="24" height="24" src="images/vp.png" /><strong>VideoProjection</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/VideoProjection.html" target="_blank">API帮助</a> &emsp;
            <a id="test_vp_add"  href="javascript:call(test_vp_add)" class="tip-hotspot" data-tip="添加视频投影">Add</a> &emsp;
            <a id="test_vp_update"  href="javascript:call(test_vp_update)" class="tip-hotspot" data-tip="修改视频投影">Update</a> &emsp;
            <a id="test_vp_delete"  href="javascript:call(test_vp_delete)" class="tip-hotspot" data-tip="删除视频投影">Delete</a> &emsp;
            <a id="test_vp_clear"  href="javascript:call(test_vp_clear)" class="tip-hotspot" data-tip="清空视频投影">Clear</a> &emsp;
            <a id="test_vp_focus"  href="javascript:call(test_vp_focus)" class="tip-hotspot" data-tip="定位视频投影">Focus</a> &emsp;
            <a id="test_vp_show"  href="javascript:call(test_vp_show)" class="tip-hotspot" data-tip="显示视频投影">Show</a> &emsp;
            <a id="test_vp_hide"  href="javascript:call(test_vp_hide)" class="tip-hotspot" data-tip="隐藏视频投影">Hide</a> &emsp;
            <a id="test_vp_get"  href="javascript:call(test_vp_get)" class="tip-hotspot" data-tip="获取视频投影">Get</a> <br><br>&emsp;

            <a id="test_vp_setVideoURL"  href="javascript:call(test_vp_setVideoURL)"><font color="#555">设置视频地址：</font>setVideoURL</a><br> &emsp;
            <a id="test_vp_setLocation"  href="javascript:call(test_vp_setLocation)"><font color="#555">设置位置：</font>setLocation</a><br> &emsp;
            <a id="test_vp_setRotation"  href="javascript:call(test_vp_setRotation)"><font color="#555">设置旋转值：</font>setRotation</a><br> &emsp;
            <a id="test_vp_setFovy"  href="javascript:call(test_vp_setFovy)"><font color="#555">设置垂直夹角：</font>setFovy</a><br><br> &emsp;

            <a id="test_vp_setAspectRatio"  href="javascript:call(test_vp_setAspectRatio)"><font color="#555">设置纵横比：</font>setAspectRatio</a><br> &emsp;
            <a id="test_vp_setDistance"  href="javascript:call(test_vp_setDistance)"><font color="#555">设置距离：</font>setDistance</a><br> &emsp;
            <a id="test_vp_setDepthCulling"  href="javascript:call(test_vp_setDepthCulling)"><font color="#555">设置是否背面剔除：</font>setDepthCulling</a><br> &emsp;
            <a id="test_vp_setFrustumColor"  href="javascript:call(test_vp_setFrustumColor)"><font color="#555">设置投影线框颜色：</font>setFrustumColor</a><br><br> &emsp;

        </div>

        <div id="a_Panorama" >
            <img width="24" height="24" src="images/panorama.png" /><strong>Panorama</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Panorama.html" target="_blank">API帮助</a> &emsp;
            <a id="test_panorama_add"  href="javascript:call(test_panorama_add)" class="tip-hotspot" data-tip="添加全景图">Add</a> &emsp;
            <a id="test_panorama_update"  href="javascript:call(test_panorama_update)" class="tip-hotspot" data-tip="修改">Update</a> &emsp;
            <a id="test_panorama_delete"  href="javascript:call(test_panorama_delete)" class="tip-hotspot" data-tip="删除">Delete</a> &emsp;
            <a id="test_panorama_clear"  href="javascript:call(test_panorama_clear)" class="tip-hotspot" data-tip="清空">Clear</a> &emsp;
            <a id="test_panorama_focus"  href="javascript:call(test_panorama_focus)" class="tip-hotspot" data-tip="定位">Focus</a> &emsp;
            <a id="test_panorama_get"  href="javascript:call(test_panorama_get)" class="tip-hotspot" data-tip="获取信息">Get</a> &emsp;

            <a id="test_panorama_enter"  href="javascript:call(test_panorama_enter)" class="tip-hotspot" data-tip="进入全景图">Enter</a> &emsp;
            <a id="test_panorama_switchMode"  href="javascript:call(test_panorama_switchMode)" class="tip-hotspot" data-tip="切换显示模式">SwitchMode</a> &emsp;
            <a id="test_panorama_exit"  href="javascript:call(test_panorama_exit)" class="tip-hotspot" data-tip="退出全景图">Exit</a> &emsp;
        </div>

        <div id="a_Decal" >
            <img width="24" height="24" src="images/decal.png" /><strong>Decal</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Decal.html" target="_blank">API帮助</a> &emsp;
            <a id="test_decal_add"  href="javascript:call(test_decal_add)" class="tip-hotspot" data-tip="添加贴画">Add</a> &emsp;
            <a id="test_decal_update"  href="javascript:call(test_decal_update)" class="tip-hotspot" data-tip="修改">Update</a> &emsp;
            <a id="test_decal_delete"  href="javascript:call(test_decal_delete)" class="tip-hotspot" data-tip="删除">Delete</a> &emsp;
            <a id="test_decal_clear"  href="javascript:call(test_decal_clear)" class="tip-hotspot" data-tip="清空">Clear</a> &emsp;
            <a id="test_decal_focus"  href="javascript:call(test_decal_focus)" class="tip-hotspot" data-tip="定位">Focus</a> &emsp;
            <a id="test_decal_focusAll"  href="javascript:call(test_decal_focusAll)" class="tip-hotspot" data-tip="定位显示所有">FocusAll</a> &emsp;
            <a id="test_decal_get"  href="javascript:call(test_decal_get)" class="tip-hotspot" data-tip="获取信息">Get</a> &emsp;
        </div>

        <div id="a_DynamicWater" >
            <img width="24" height="24" src="images/dynamicwater.png" /><strong>DynamicWater</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/DynamicWater.html" target="_blank">API帮助</a> &emsp;
            <a id="test_dynamicWater_add"  href="javascript:call(test_dynamicWater_add)" class="tip-hotspot" data-tip="添加动态水">Add</a> &emsp;
            <a id="test_dynamicWater_update"  href="javascript:call(test_dynamicWater_update)" class="tip-hotspot" data-tip="修改">Update</a> &emsp;
            <a id="test_dynamicWater_delete"  href="javascript:call(test_dynamicWater_delete)" class="tip-hotspot" data-tip="删除">Delete</a> &emsp;
            <a id="test_dynamicWater_clear"  href="javascript:call(test_dynamicWater_clear)" class="tip-hotspot" data-tip="清空">Clear</a> &emsp;
            <a id="test_dynamicWater_focus"  href="javascript:call(test_dynamicWater_focus)" class="tip-hotspot" data-tip="定位">Focus</a> &emsp;
            <!--
            <a id="test_dynamicWater_focusAll"  href="javascript:call(test_dynamicWater_focusAll)" class="tip-hotspot" data-tip="定位所有">FocusAll</a> &emsp;
            -->
            <a id="test_dynamicWater_get"  href="javascript:call(test_dynamicWater_get)" class="tip-hotspot" data-tip="获取信息">Get</a> &emsp;
        </div>

         <div id="a_BoxTrigger">
            <img width="24" height="24" src="images/boxTrigger.png" /><strong>&nbsp;BoxTrigger</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/boxTrigger.html" target="_blank">API帮助</a>&emsp;
            <a id="test_boxTrigger_add"  href="javascript:call(test_boxTrigger_add)" class="tip-hotspot" data-tip="添加盒子热区范围对象">Add</a>&emsp;
            <a id="test_boxTrigger_delete"  href="javascript:call(test_boxTrigger_delete)" class="tip-hotspot" data-tip="删除盒子热区范围对象">Delete</a>&emsp;
            <a id="test_boxTrigger_clear"  href="javascript:call(test_boxTrigger_clear)" class="tip-hotspot" data-tip="清空盒子热区范围对象">Clear</a>&emsp;

        </div>

        <div id="a_FloodFill">
            <img width="24" height="24" src="images/floodFill.png" /><strong>FloodFill</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/floodFill.html" target="_blank">API帮助</a> &emsp;
            <a id="test_floodFill_add"  href="javascript:call(test_floodFill_add)" class="tip-hotspot" data-tip="添加FloodFill">Add</a> &emsp;
            <a id="test_floodFill_update"  href="javascript:call(test_floodFill_update)" class="tip-hotspot" data-tip="修改FloodFill">Update</a> &emsp;
            <a id="test_floodFill_delete"  href="javascript:call(test_floodFill_delete)" class="tip-hotspot" data-tip="删除指定的FloodFill">Delete</a> &emsp;
            <a id="test_floodFill_clear"  href="javascript:call(test_floodFill_clear)" class="tip-hotspot" data-tip="清空所有的FloodFill">Clear</a> &emsp;
            <a id="test_floodFill_focus"  href="javascript:call(test_floodFill_focus)" class="tip-hotspot" data-tip="定位FloodFill">Focus</a>  &emsp;
            <a id="test_floodFill_show"  href="javascript:call(test_floodFill_show)" class="tip-hotspot" data-tip="显示指定的FloodFill">Show</a> &emsp;
            <a id="test_floodFill_showAll"  href="javascript:call(test_floodFill_showAll)" class="tip-hotspot" data-tip="显示所有的FloodFill">ShowAll</a> &emsp;
            <a id="test_floodFill_hide"  href="javascript:call(test_floodFill_hide)" class="tip-hotspot" data-tip="隐藏指定的FloodFill">Hide</a> &emsp;
            <a id="test_floodFill_hideAll"  href="javascript:call(test_floodFill_hideAll)" class="tip-hotspot" data-tip="隐藏所有的FloodFill">HideAll</a> &emsp;
            <a id="test_floodFill_get"  href="javascript:call(test_floodFill_get)" class="tip-hotspot" data-tip="获取指定的FloodFill信息">Get</a> &emsp;
        </div>

        <div id="a_Cesium3DTileset">
            <img width="24" height="24" src="images/cesium3DTile.png" /><strong>Cesium3DTileset</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/cesium3DTileset.html" target="_blank">API帮助</a> &emsp;
            <a id="test_cesium3DTileset_add"  href="javascript:call(test_cesium3DTileset_add)" class="tip-hotspot" data-tip="添加Cesium3DTileset">Add</a> &emsp;
            <a id="test_cesium3DTileset_update"  href="javascript:call(test_cesium3DTileset_update)" class="tip-hotspot" data-tip="修改Cesium3DTileset">Update</a> &emsp;
            <a id="test_cesium3DTileset_delete"  href="javascript:call(test_cesium3DTileset_delete)" class="tip-hotspot" data-tip="删除指定的Cesium3DTileset">Delete</a> &emsp;
            <a id="test_cesium3DTileset_clear"  href="javascript:call(test_cesium3DTileset_clear)" class="tip-hotspot" data-tip="清空所有的Cesium3DTileset">Clear</a> &emsp;
            <a id="test_cesium3DTileset_focus"  href="javascript:call(test_cesium3DTileset_focus)" class="tip-hotspot" data-tip="定位Cesium3DTileset">Focus</a>  &emsp;
            <a id="test_cesium3DTileset_show"  href="javascript:call(test_cesium3DTileset_show)" class="tip-hotspot" data-tip="显示指定的Cesium3DTileset">Show</a> &emsp;
            <a id="test_cesium3DTileset_showAll"  href="javascript:call(test_cesium3DTileset_showAll)" class="tip-hotspot" data-tip="显示所有的Cesium3DTileset">ShowAll</a> &emsp;
            <a id="test_cesium3DTileset_hide"  href="javascript:call(test_cesium3DTileset_hide)" class="tip-hotspot" data-tip="隐藏指定的Cesium3DTileset">Hide</a> &emsp;
            <a id="test_cesium3DTileset_hideAll"  href="javascript:call(test_cesium3DTileset_hideAll)" class="tip-hotspot" data-tip="隐藏所有的Cesium3DTileset">HideAll</a> &emsp;
            <a id="test_cesium3DTileset_get"  href="javascript:call(test_cesium3DTileset_get)" class="tip-hotspot" data-tip="获取指定的Cesium3DTileset信息">Get</a> &emsp;
        </div>        

        <div id="a_ImageryLayer">
            <img width="24" height="24" src="images/acp.png" /><strong>ImageryLayer</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/imageryLayer.html" target="_blank">API帮助</a> &emsp;
            <a id="test_imageryLayer_init"  href="javascript:call(test_imageryLayer_init)" class="tip-hotspot" data-tip="初始化图层服务">Init</a> &emsp;
            <a id="test_imageryLayer_add"  href="javascript:call(test_imageryLayer_add)" class="tip-hotspot" data-tip="添加图层服务">Add</a> &emsp;

            <a id="test_imageryLayer_addVTPK"  href="javascript:call(test_imageryLayer_addVTPK)" class="tip-hotspot" data-tip="图层服务叠加VTPK标注显示">AddVTPK</a> &emsp;
            <a id="test_imageryLayer_deleteVTPK"  href="javascript:call(test_imageryLayer_deleteVTPK)" class="tip-hotspot" data-tip="删除叠加的VTPK标注显示">DeleteVTPK</a> &emsp;
            <a id="test_imageryLayer_setVTPKVisable"  href="javascript:call(test_imageryLayer_setVTPKVisable)" class="tip-hotspot" data-tip="设置叠加的VTPK标注可见性">SetVTPKVisable</a> &emsp;

            <a id="test_imageryLayer_setDrawOrder"  href="javascript:call(test_imageryLayer_setDrawOrder)" class="tip-hotspot" data-tip="设置图层服务的顺序">SetDrawOrder</a> &emsp;
            <a id="test_imageryLayer_setDrawTop"  href="javascript:call(test_imageryLayer_setDrawTop)" class="tip-hotspot" data-tip="设置图层置顶显示">SetDrawTop</a> &emsp;
            <a id="test_imageryLayer_setDrawBottom"  href="javascript:call(test_imageryLayer_setDrawBottom)" class="tip-hotspot" data-tip="设置图层置底显示">SetDrawBottom</a> &emsp;

            <a id="test_imageryLayer_focus"  href="javascript:call(test_imageryLayer_focus)" class="tip-hotspot" data-tip="定位图层服务">Focus</a> &emsp;
            <a id="test_imageryLayer_show"  href="javascript:call(test_imageryLayer_show)" class="tip-hotspot" data-tip="显示图层服务">Show</a> &emsp;
            <a id="test_imageryLayer_hide"  href="javascript:call(test_imageryLayer_hide)" class="tip-hotspot" data-tip="隐藏图层服务">Hide</a> &emsp;
            <a id="test_imageryLayer_delete"  href="javascript:call(test_imageryLayer_delete)" class="tip-hotspot" data-tip="删除图层服务">Delete</a> &emsp;
        </div>


        <div id="a_Misc" >
            <img width="24" height="24" src="images/misc.png" /><strong>Misc</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Misc.html" target="_blank">API帮助</a><br> &emsp;     
            <a id="test_misc_addImageButton"  href="javascript:call(test_misc_addImageButton)"><font color="#555">添加图片按钮：</font>AddImageButton</a><br> &emsp;
            <a id="test_misc_deleteImageButton"  href="javascript:call(test_misc_deleteImageButton)"><font color="#555">删除图片按钮：</font>DeleteImageButton</a><br><br> &emsp;
            
            <a id="test_misc_getConvexPolygon"  href="javascript:call(test_misc_getConvexPolygon)"><font color="#555">获取凸多边形顶点索引：</font>GetConvexPolygon</a><br><br> &emsp;

            <!--
            <a id="test_misc_addAnimatedImageButton"  href="javascript:call(test_misc_addAnimatedImageButton)"><font color="#555">添加动画按钮：</font>AddAnimatedImageButton</a><br><br> &emsp;
            -->

            <a id="test_misc_playVideo"  href="javascript:call(test_misc_playVideo)"><font color="#555">在窗口指定位置播放视频：</font>PlayVideo</a><br> &emsp;
            <a id="test_misc_stopPlayVideo"  href="javascript:call(test_misc_stopPlayVideo)"><font color="#555">停止视频播放并隐藏视频窗口：</font>StopPlayVideo</a><br> &emsp;
            <a id="test_misc_playMovie"  href="javascript:call(test_misc_playMovie)"><font color="#555">全屏播放影片：</font>PlayMovie</a><br> &emsp;
            <a id="test_misc_stopMovie"  href="javascript:call(test_misc_stopMovie)"><font color="#555">停止全屏播放影片：</font>StopMovie</a><br> &emsp;
            <a id="test_misc_playVideoAlone"  href="javascript:call(test_misc_playVideoAlone)"><font color="#555">在独立的进程播放视频：</font>PlayVideoAlone</a><br> &emsp;
            <a id="test_misc_stopPlayVideoAlone"  href="javascript:call(test_misc_stopPlayVideoAlone)"><font color="#555">停止在独立的进程播放视频：</font>StopPlayVideoAlone</a><br><br> &emsp;
            <a id="test_misc_callBPFunction"  href="javascript:call(test_misc_callBPFunction)"><font color="#555">调用蓝图函数：</font>CallBPFunction</a><br> &emsp;
           
            <a id="test_misc_enterReportMode"  href="javascript:call(test_misc_enterReportMode)"><font color="#555">进入汇报演示模式：</font>EnterReportMode</a><br> &emsp;
            <a id="test_misc_exitReportMode"  href="javascript:call(test_misc_exitReportMode)"><font color="#555">退出汇报演示模式：</font>ExitReportMode</a><br><br><br> &emsp;

            <a id="test_misc_enterMultiViewportMode"  href="javascript:call(test_misc_enterMultiViewportMode)"><font color="#555">进入多视口模式：</font>EnterMultiViewportMode</a><br> &emsp;
            <a id="test_misc_setMultiviewportInteractSync"  href="javascript:call(test_misc_setMultiviewportInteractSync)"><font color="#555">设置多视口同步：</font>SetMultiviewportInteractSync</a><br> &emsp;
            <a id="test_misc_setActiveViewport"  href="javascript:call(test_misc_setActiveViewport)"><font color="#555">设置当前激活视口：</font>SetActiveViewport</a><br> &emsp;
            <a id="test_misc_getActiveViewport"  href="javascript:call(test_misc_getActiveViewport)"><font color="#555">获取当前激活视口：</font>GetActiveViewport</a><br> &emsp;
            <a id="test_misc_exitMultiViewportMode"  href="javascript:call(test_misc_exitMultiViewportMode)"><font color="#555">退出多视口模式：</font>ExitMultiViewportMode</a><br><br> &emsp;
            

            <a id="test_misc_projectCountAll"  href="javascript:call(test_misc_projectCountAll)"><font color="#555">统计工程包含的全部资产：</font>ProjectCountAll</a><br><br> &emsp;
            <a id="test_misc_projectCount"  href="javascript:call(test_misc_projectCount)"><font color="#555">统计工程包含的各类资产：</font>ProjectCount</a><br><br> &emsp;

            <a id="test_misc_getMaterial"  href="javascript:call(test_misc_getMaterial)"><font color="#555">查询模型材质信息：</font>GetMaterial</a><br> &emsp;
            <a id="test_misc_getBPFunction"  href="javascript:call(test_misc_getBPFunction)"><font color="#555">查询蓝图函数信息：</font>GetBPFunction</a><br><br> &emsp;

            <a id="test_misc_reloadPak"  href="javascript:call(test_misc_reloadPak)"><font color="#555">重新加载pak文件：</font>ReloadPak</a><br> &emsp;
            

            

            <a id="test_misc_hideAllFoliages"  href="javascript:call(test_misc_hideAllFoliages)"><font color="#555">隐藏所有植物：</font>HideAllFoliages</a><br> &emsp;
            <a id="test_misc_showAllFoliages"  href="javascript:call(test_misc_showAllFoliages)"><font color="#555">显示所有植物：</font>ShowAllFoliages</a><br><br> &emsp;
        
        </div>

        <div id="a_Tools" >
            <img width="24" height="24" src="images/tools.png" /><strong>Tools</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Tools.html" target="_blank">API帮助</a><br> &emsp;
            <a id="test_tools_startPolygonClip"  href="javascript:call(test_tools_startPolygonClip)"><font color="#555">多边形剖切：</font>StartPolygonClip</a><br> &emsp;
            <a id="test_tools_stopPolygonClip"  href="javascript:call(test_tools_stopPolygonClip)"><font color="#555">停止多边形剖切：</font>StopPolygonClip</a><br><br> &emsp;

            <a id="test_tools_startPlaneClip"  href="javascript:call(test_tools_startPlaneClip)"><font color="#555">开始面剖切：</font>StartPlaneClip</a><br> &emsp;
            <a id="test_tools_stopPlaneClip"  href="javascript:call(test_tools_stopPlaneClip)"><font color="#555">停止面剖切：</font>StopPlaneClip</a><br><br> &emsp;

            <a id="test_tools_startVolumeClip"  href="javascript:call(test_tools_startVolumeClip)"><font color="#555">开始体剖切：</font>StartVolumeClip</a><br> &emsp;
            <a id="test_tools_updateVolumeClip"  href="javascript:call(test_tools_updateVolumeClip)"><font color="#555">更新体剖切：</font>UpdateVolumeClip</a><br> &emsp;
            <a id="test_tools_stopVolumeClip"  href="javascript:call(test_tools_stopVolumeClip)"><font color="#555">停止体剖切：</font>StopVolumeClip</a><br><br> &emsp;

            <a id="test_tools_startMeasurement"  href="javascript:call(test_tools_startMeasurement)"><font color="#555">进入测量模式并开始测量：</font>StartMeasurement</a><br> &emsp;
            <a id="test_tools_stopMeasurement"  href="javascript:call(test_tools_stopMeasurement)"><font color="#555">停止测量：</font>StopMeasurement</a><br><br> &emsp;

            <a id="test_tools_lineIntersect"  href="javascript:call(test_tools_lineIntersect)"><font color="#555">单条线段求交：</font>LineIntersect</a><br> &emsp;
            <a id="test_tools_linesIntersect"  href="javascript:call(test_tools_linesIntersect)"><font color="#555">多条线段求交：</font>LinesIntersect</a><br><br> &emsp;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
            <a id="test_tools_startGeometryEdit"  href="javascript:call(test_tools_startGeometryEdit)"><font color="#555">顶点编辑：</font>StartGeometryEdit</a><br> &emsp;
            <a id="test_tools_stopGeometryEdit"  href="javascript:call(test_tools_stopGeometryEdit)"><font color="#555">退出顶点编辑：</font>StopGeometryEdit</a><br><br> &emsp;

            <a id="test_tools_startSkylineAnalysis"  href="javascript:call(test_tools_startSkylineAnalysis)"><font color="#555">开始天际线分析：</font>StartSkylineAnalysis</a><br> &emsp;
            <a id="test_tools_stopSkylineAnalysis"  href="javascript:call(test_tools_stopSkylineAnalysis)"><font color="#555">停止天际线分析：</font>StopSkylineAnalysis</a><br> &emsp;
            <a id="test_tools_exportSkyline"  href="javascript:call(test_tools_exportSkyline)"><font color="#555">导出天际线：</font>ExportSkyline</a><br><br> &emsp;


            <a id="test_tools_startViewshedAnalysis"  href="javascript:call(test_tools_startViewshedAnalysis)"><font color="#555">开始视域分析：</font>StartViewshedAnalysis</a><br> &emsp;
            <a id="test_tools_stopViewshedAnalysis"  href="javascript:call(test_tools_stopViewshedAnalysis)"><font color="#555">停止视域分析：</font>StopViewshedAnalysis</a><br><br> &emsp;


            <a id="test_tools_startFloodFill"  href="javascript:call(test_tools_startFloodFill)"><font color="#555">开始水淹分析：</font>StartFloodFill</a><br> &emsp;
            <a id="test_tools_stopFloodFill"  href="javascript:call(test_tools_stopFloodFill)"><font color="#555">停止水淹分析：</font>StopFloodFill</a><br><br> &emsp;    
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
            <a id="test_tools_startVisiblityAnalysis"  href="javascript:call(test_tools_startVisiblityAnalysis)"><font color="#555">开始通视分析：</font>StartVisiblityAnalysis</a><br> &emsp;
            <a id="test_tools_stopVisiblityAnalysis"  href="javascript:call(test_tools_stopVisiblityAnalysis)"><font color="#555">停止通视分析：</font>StopVisiblityAnalysis</a><br><br> &emsp;    
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             

            <a id="test_tools_startViewDomeAnalysis"  href="javascript:call(test_tools_startViewDomeAnalysis)"><font color="#555">开始开敞度分析：</font>StartViewDomeAnalysis</a><br> &emsp;
            <a id="test_tools_stopViewDomeAnalysis"  href="javascript:call(test_tools_stopViewDomeAnalysis)"><font color="#555">停止开敞度分析：</font>StopViewDomeAnalysis</a><br><br> &emsp;    
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
            <a id="test_tools_startCutFillAnalysis"  href="javascript:call(test_tools_startCutFillAnalysis)"><font color="#555">开始填挖方分析：</font>StartCutFillAnalysis</a><br> &emsp;
            <a id="test_tools_stopCutFillAnalysis"  href="javascript:call(test_tools_stopCutFillAnalysis)"><font color="#555">停止填挖方分析：</font>StopCutFillAnalysis</a><br><br> &emsp;   

            <a id="test_tools_startSunshineAnalysis"  href="javascript:call(test_tools_startSunshineAnalysis)"><font color="#555">开始日照分析：</font>StartSunshineAnalysis</a><br> &emsp;
            <a id="test_tools_stopSunshineAnalysis"  href="javascript:call(test_tools_stopSunshineAnalysis)"><font color="#555">停止日照分析：</font>StopSunshineAnalysis</a><br><br> &emsp;    

            <a id="test_tools_startTerrainSlopeAnalysis"  href="javascript:call(test_tools_startTerrainSlopeAnalysis)"><font color="#555">开始坡度坡向分析：</font>StartTerrainSlopeAnalysis</a><br> &emsp;
            <a id="test_tools_stopTerrainSlopeAnalysis"  href="javascript:call(test_tools_stopTerrainSlopeAnalysis)"><font color="#555">停止坡度坡向分析：</font>StopTerrainSlopeAnalysis</a><br><br> &emsp;    

            <a id="test_tools_startContourLineAnalysis"  href="javascript:call(test_tools_startContourLineAnalysis)"><font color="#555">开始等高线分析：</font>StartContourLineAnalysis</a><br> &emsp;
            <a id="test_tools_stopContourLineAnalysis"  href="javascript:call(test_tools_stopContourLineAnalysis)"><font color="#555">停止等高线分析：</font>StopContourLineAnalysis</a><br><br> &emsp;   
         
            
            <a id="test_tools_showUIPanel"  href="javascript:call(test_tools_showUIPanel)"><font color="#555">显示操作面板窗口：</font>ShowUIPanel</a><br> &emsp;
            <a id="test_tools_hideUIPanel"  href="javascript:call(test_tools_hideUIPanel)"><font color="#555">隐藏操作面板状态：</font>HideUIPanel</a><br>  &emsp;
            <a id="test_tools_getUIPanel"  href="javascript:call(test_tools_getUIPanel)"><font color="#555">查询操作面板状态：</font>GetUIPanel</a><br><br>  &emsp;
           
            
            <a id="test_tools_replaceTextureByVideo"  href="javascript:call(test_tools_replaceTextureByVideo)"><font color="#555">使用视频流替换纹理：</font>ReplaceTextureByVideo</a><br> &emsp;   
            <a id="test_tools_replaceTextureByImage"  href="javascript:call(test_tools_replaceTextureByImage)"><font color="#555">使用图片替换纹理：</font>ReplaceTextureByImage</a><br> &emsp;   
            <a id="test_tools_replaceTextureByUrl"  href="javascript:call(test_tools_replaceTextureByUrl)"><font color="#555">使用网页替换纹理：</font>ReplaceTextureByUrl</a><br> &emsp;   
            <a id="test_tools_restoreTexture"  href="javascript:call(test_tools_restoreTexture)"><font color="#555">恢复纹理：</font>RestoreTexture</a><br> &emsp;   
        </div>

        <div id="a_Settings">
            <img width="24" height="24" src="images/settings.png" /><strong>Settings</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Settings.html" target="_blank">API帮助</a><br> &emsp;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             
            <a id="test_settings_setMainUIVisibility"  href="javascript:call(test_settings_setMainUIVisibility)"><font color="#555">显示|隐藏主界面UI：</font>SetMainUIVisibility</a><br> &emsp;
            <a id="test_settings_setJoystickVisible"  href="javascript:call(test_settings_setJoystickVisible)"><font color="#555">显示|隐藏操纵杆UI：</font>SetScreenControlsVisible</a><br> &emsp;
            <a id="test_settings_setToolbarVisible"  href="javascript:call(test_settings_setToolbarVisible)"><font color="#555">显示|隐藏右侧工具栏：</font>SetToolbarVisible</a><br> &emsp;
            

            <a id="test_setings_setMainPanelPos"  href="javascript:call(test_setings_setMainPanelPos)"><font color="#555">设置资源面板位置偏移：</font>SetMainPanelPos</a><br> &emsp;  

            <a id="test_setings_showPropertiesPanel"  href="javascript:call(test_setings_showPropertiesPanel)"><font color="#555">显示图层树上对象的属性面板：</font>ShowPropertiesPanel</a><br> &emsp;  
            <a id="test_setings_hidePropertiesPanel"  href="javascript:call(test_setings_hidePropertiesPanel)"><font color="#555">隐藏图层树上对象的属性面板：</font>HidePropertiesPanel</a><br> &emsp;  
            <a id="test_setings_setPropertiesPanelPos"  href="javascript:call(test_setings_setPropertiesPanelPos)"><font color="#555">设置图层树上对象属性面板的位置偏移：</font>SetPropertiesPanelPos</a><br> &emsp;  


            <a id="test_settings_setCampassVisible"  href="javascript:call(test_settings_setCampassVisible)"><font color="#555">显示|隐藏指北针：</font>SetCampassVisible</a><br> &emsp;
            <a id="test_settings_setCampassPosition"  href="javascript:call(test_settings_setCampassPosition)"><font color="#555">设置指北针位置：</font>setCampassPosition</a><br> &emsp;
            
            <a id="test_settings_setMousePickMask"  href="javascript:call(test_settings_setMousePickMask)"><font color="#555">设置鼠标拾取：</font>SetMousePickMask</a><br> &emsp;
            
            <a id="test_settings_enableMouseRightClick"  href="javascript:call(test_settings_enableMouseRightClick)"><font color="#555">开启鼠标右键点击拾取：</font>EnableRightClickMousePick</a><br> &emsp;
        
            <a id="test_settings_setMapMode"  href="javascript:call(test_settings_setMapMode)"><font color="#555">设置地图模式：</font>SetMapMode</a><br> &emsp;
            <a id="test_settings_getMapMode"  href="javascript:call(test_settings_getMapMode)"><font color="#555">获取地图模式：</font>GetMapMode</a><br> &emsp;
            <a id="test_settings_setHighlightColor"  href="javascript:call(test_settings_setHighlightColor)"><font color="#555">设置高亮的颜色：</font>SetHighlightColor</a><br> &emsp;
            <a id="test_settings_setFovX"  href="javascript:call(test_settings_setFovX)"><font color="#555">设置水平视场角：</font>SetFovX</a><br> &emsp;
            <a id="test_settings_setOceanColor"  href="javascript:call(test_settings_setOceanColor)"><font color="#555">设置海洋颜色：</font>setOceanColor</a><br> &emsp;
            
            <a id="test_settings_setEnableInteract"  href="javascript:call(test_settings_setEnableInteract)"><font color="#555">设置交互开关：</font>SetEnableInteract</a><br> &emsp;
            <a id="test_settings_setCharacterRoaming"  href="javascript:call(test_settings_setCharacterRoaming)"><font color="#555">设置人物漫游：</font>SetCharacterRoaming</a><br><br> &emsp;
            
            <a id="test_settings_setInteractiveMode"  href="javascript:call(test_settings_setInteractiveMode)"><font color="#555">设置交互模式：</font>SetInteractiveMode</a><br> &emsp;
            <a id="test_settings_getInteractiveMode"  href="javascript:call(test_settings_getInteractiveMode)"><font color="#555">获取交互模式：</font>GetInteractiveMode</a><br> &emsp;
            
            <a id="test_settings_setCharacterAssetPath"  href="javascript:call(test_settings_setCharacterAssetPath)"><font color="#555">角色漫游下设置人物模型：</font>SetCharacterAssetPath</a><br> &emsp;
            <a id="test_settings_setDroneAssetPath"  href="javascript:call(test_settings_setDroneAssetPath)"><font color="#555">无人机漫游下设置无人机模型：</font>SetDroneAssetPath</a><br> &emsp;
        

            <a id="test_settings_setTerrainAlpha"  href="javascript:call(test_settings_setTerrainAlpha)"><font color="#555">设置地形透明度：</font>SetTerrainAlpha</a><br> &emsp;
            <a id="test_settings_setEnableCameraMovingEvent"  href="javascript:call(test_settings_setEnableCameraMovingEvent)"><font color="#555">设置是否触发CameraMoving：</font>SetEnableCameraMovingEvent</a><br> &emsp;
            <a id="test_settings_setWMTSLayerVisible"  href="javascript:call(test_settings_setWMTSLayerVisible)"><font color="#555">设置WMTS图层的可见性：</font>SetWMTSLayerVisible</a><br> &emsp;
            <a id="test_settings_setWMTSLayerOpacity"  href="javascript:call(test_settings_setWMTSLayerOpacity)"><font color="#555">设置WMTS图层的透明度：</font>SetWMTSLayerOpacity</a><br> &emsp;
            <a id="test_settings_getProjectWKT"  href="javascript:call(test_settings_getProjectWKT)"><font color="#555">获取ACP工程的坐标系配准：</font>GetProjectWKT</a><br> &emsp;
            <a id="test_settings_getVTPK"  href="javascript:call(test_settings_getVTPK)"><font color="#555">获取场景内所有的VTPK标注：</font>GetLabelLayer</a><br> &emsp;
            <a id="test_settings_setVTPK"  href="javascript:call(test_settings_setVTPK)"><font color="#555">设置VTPK标注：</font>SetLabelLayer</a><br> &emsp;
            <a id="test_settings_removeVTPK"  href="javascript:call(test_settings_removeVTPK)"><font color="#555">移除VTPK标注：</font>RemoveLabelLayer</a><br> &emsp;
            <a id="test_settings_setCursorAutoSync"  href="javascript:call(test_settings_setCursorAutoSync)"><font color="#555">设置鼠标同步：</font>SetCursorAutoSync</a><br> &emsp;

            <a id="test_settings_setGroundHeight"  href="javascript:call(test_settings_setGroundHeight)" class="tip-hotspot" data-tip="设置图层服务的高度"><font color="#555">设置图层服务的高度：</font>SetGroundHeight</a><br> &emsp;
            <a id="test_settings_setLabelScale"  href="javascript:call(test_settings_setLabelScale)" class="tip-hotspot" data-tip="设置VTPK标注的显示比例"><font color="#555">设置VTPK标注的显示比例：</font>SetLabelLayerScale</a> <br> &emsp;
            
            <a id="test_settings_setWMTSLayerEnableDecal"  href="javascript:call(test_settings_setWMTSLayerEnableDecal)" class="tip-hotspot" data-tip="设置网络图层服务是否贴合地形或对象"><font color="#555">设置网络图层服务是否贴合地形或对象：</font>SetImageLayerEnableDecal</a> &emsp;
        

        </div>

        <div id="a_SettingsPanel" >
            <img width="24" height="24" src="images/settingsPanel.png" /><strong>SettingsPanel</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/SettingsPanel.html" target="_blank">API帮助</a><br> &emsp;

            <a id="test_settingsPanel_setReportMode"  href="javascript:call(test_settingsPanel_setReportMode)"><font color="#555">设置面板--设置汇报模式：</font>SetReportMode</a><br> &emsp;
            <a id="test_settingsPanel_getReportMode"  href="javascript:call(test_settingsPanel_getReportMode)"><font color="#555">设置面板--获取汇报模式：</font>GetReportMode</a><br><br> &emsp;

            <a id="test_settingsPanel_setControlMode"  href="javascript:call(test_settingsPanel_setControlMode)"><font color="#555">设置面板--设置控制参数：</font>SetControlMode</a><br> &emsp;
            <a id="test_settingsPanel_getControlMode"  href="javascript:call(test_settingsPanel_getControlMode)"><font color="#555">设置面板--获取控制参数：</font>GetControlMode</a><br><br> &emsp;

            <a id="test_settingsPanel_setPostProcessMode"  href="javascript:call(test_settingsPanel_setPostProcessMode)"><font color="#555">设置面板--设置后期参数：</font>SetPostProcessMode</a><br> &emsp;
            <a id="test_settingsPanel_getPostProcessMode"  href="javascript:call(test_settingsPanel_getPostProcessMode)"><font color="#555">设置面板--获取后期参数：</font>GetPostProcessMode</a><br><br> &emsp;

            <a id="test_settingsPanel_setCameraMode"  href="javascript:call(test_settingsPanel_setCameraMode)"><font color="#555">设置面板--设置相机参数：</font>SetCameraMode</a><br> &emsp;
            <a id="test_settingsPanel_getCameraMode"  href="javascript:call(test_settingsPanel_getCameraMode)"><font color="#555">设置面板--获取相机参数：</font>GetCameraMode</a><br><br> &emsp;

            <a id="test_settingsPanel_setMapMode"  href="javascript:call(test_settingsPanel_setMapMode)"><font color="#555">设置面板--设置地图模式：</font>SetMapMode</a><br> &emsp;
            <a id="test_settingsPanel_getMapMode"  href="javascript:call(test_settingsPanel_getMapMode)"><font color="#555">设置面板--获取地图模式：</font>GetMapMode</a><br> &emsp;
        </div>

        <div id="a_Weather" >
            <img width="24" height="24" src="images/weather.png" /><strong>Weather</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/Weather.html" target="_blank">API帮助</a><br> &emsp;
            <a id="test_weather_getParams"  href="javascript:call(test_weather_getParams)"><font color="#555">获取天气参数：</font>GetParams</a><br> &emsp;
            <a id="test_weather_getDateTime"  href="javascript:call(test_weather_getDateTime)"><font color="#555">获取日期时间：</font>GetDateTime</a><br> &emsp;

            <a id="test_weather_setSunIntensity"  href="javascript:call(test_weather_setSunIntensity)"><font color="#555">设置太阳光照强度：</font>SetSunIntensity</a><br> &emsp;
            <a id="test_weather_setMoonIntensity"  href="javascript:call(test_weather_setMoonIntensity)"><font color="#555">设置月亮光照强度：</font>SetMoonIntensity</a><br> &emsp;

            <a id="test_weather_setSunSize"  href="javascript:call(test_weather_setSunSize)"><font color="#555">设置太阳尺寸：</font>SetSunSize</a><br> &emsp;
            <a id="test_weather_setMoonSize"  href="javascript:call(test_weather_setMoonSize)"><font color="#555">设置月亮尺寸：</font>SetMoonSize</a><br> &emsp;

            <a id="test_weather_setAmbientLightIntensity"  href="javascript:call(test_weather_setAmbientLightIntensity)"><font color="#555">设置环境光强度：</font>SetAmbientLightIntensity</a><br> &emsp;
            <a id="test_weather_setTemperature"  href="javascript:call(test_weather_setTemperature)"><font color="#555">设置色温值：</font>SetTemperature</a><br><br> &emsp;

            <a id="test_weather_setShadowIntensity"  href="javascript:call(test_weather_setShadowIntensity)"><font color="#555">设置阴影强度：</font>SetShadowIntensity</a><br> &emsp;
            <a id="test_weather_setShadowQuality"  href="javascript:call(test_weather_setShadowQuality)"><font color="#555">设置阴影质量：</font>SetShadowQuality</a><br> &emsp;
            <a id="test_weather_setShadowDistance"  href="javascript:call(test_weather_setShadowDistance)"><font color="#555">设置阴影可视距离：</font>SetShadowDistance</a><br><br> &emsp;
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
            <a id="test_weather_setDateTime"  href="javascript:call(test_weather_setDateTime)"><font color="#555">设置日期时间：</font>SetDateTime</a><br> &emsp;
            <a id="test_weather_setRainParam"  href="javascript:call(test_weather_setRainParam)"><font color="#555">设置下雨效果：</font>SetRainParam</a><br> &emsp;
            <a id="test_weather_setSnowParam"  href="javascript:call(test_weather_setSnowParam)"><font color="#555">设置下雪效果：</font>SetSnowParam</a><br> &emsp;
            <a id="test_weather_disableRainSnow"  href="javascript:call(test_weather_disableRainSnow)"><font color="#555">禁用雨雪效果：</font>DisableRainSnow</a><br> &emsp;
            <a id="test_weather_setFogParam"  href="javascript:call(test_weather_setFogParam)"><font color="#555">设置雾效：</font>SetFogParam</a><br> &emsp;
            <a id="test_weather_setCloudDensity"  href="javascript:call(test_weather_setCloudDensity)"><font color="#555">设置云层密度：</font>SetCloudDensity</a><br> &emsp;
            <a id="test_weather_setCloudThickness"  href="javascript:call(test_weather_setCloudThickness)"><font color="#555">设置云层厚度：</font>SetCloudThickness</a><br> &emsp;
            <a id="test_weather_setCloudHeight"  href="javascript:call(test_weather_setCloudHeight)"><font color="#555">设置云层高度：</font>SetCloudHeight</a><br> &emsp;
            <a id="test_weather_setSkyVisibleMaxHeight"  href="javascript:call(test_weather_setSkyVisibleMaxHeight)"><font color="#555">设置天空球效果的失效高度：</font>SetSkyVisibleMaxHeight</a><br><br> &emsp;


            <a id="test_weather_setCloudParam"  href="javascript:call(test_weather_setCloudParam)"><font color="#555">设置云效参数：</font>SetCloudParam</a><br> &emsp;
            <a id="test_weather_setLowCloud"  href="javascript:call(test_weather_setLowCloud)"><font color="#555">设置低云层参数：</font>SetLowCloud</a><br> &emsp;
            <a id="test_weather_setHighCloud"  href="javascript:call(test_weather_setHighCloud)"><font color="#555">设置高云层参数：</font>SetHighCloud</a><br><br> &emsp;

            <a id="test_weather_setDarkMode"  href="javascript:call(test_weather_setDarkMode)"><font color="#555">设置黑暗模式：</font>SetDarkMode</a><br> &emsp;
            <a id="test_weather_simulateTime"  href="javascript:call(test_weather_simulateTime)"><font color="#555">模拟时间播放：</font>SimulateTime</a><br> &emsp;
            
        </div>


        <div id="a_Light">
            <img width="24" height="24" src="images/light.png" /><strong>Light</strong>&emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>&emsp;
            <a href="doc/Light.html" target="_blank">API帮助</a>&emsp;
            <a id="test_light_add"  href="javascript:call(test_light_add)" class="tip-hotspot" data-tip="添加光源">Add</a>&emsp;
            <a id="test_light_update"  href="javascript:call(test_light_update)" class="tip-hotspot" data-tip="修改光源">Update</a>&emsp;
            <a id="test_light_delete"  href="javascript:call(test_light_delete)" class="tip-hotspot" data-tip="删除光源">Delete</a>&emsp;
            <a id="test_light_clear"  href="javascript:call(test_light_clear)" class="tip-hotspot" data-tip="清空所有光源">Clear</a>&emsp;
            <a id="test_light_focus"  href="javascript:call(test_light_focus)" class="tip-hotspot" data-tip="定位光源">Focus</a>&emsp;
            <a id="test_light_show"  href="javascript:call(test_light_show)" class="tip-hotspot" data-tip="显示指定光源">Show</a>&emsp;
            <a id="test_light_hide"  href="javascript:call(test_light_hide)" class="tip-hotspot" data-tip="隐藏指定光源">Hide</a>&emsp;
            <a id="test_light_get"  href="javascript:call(test_light_get)" class="tip-hotspot" data-tip="获取指定光源详细信息">Get</a><br><br>&emsp;
            <a id="test_light_showAll"  href="javascript:call(test_light_showAll)" class="tip-hotspot" data-tip="显示所有光源">ShowAll</a> &emsp;
            <a id="test_light_hideAll"  href="javascript:call(test_light_hideAll)" class="tip-hotspot" data-tip="隐藏所有光源">HideAll</a><br>&emsp;
        </div>

        <div id="a_FiniteElement">
             <img width="24" height="24" src="images/finiteElement.png" /><strong>FiniteElement</strong>&emsp;<a class='totop' href="javascript:toTop()"> ↑Top</a>
             <br>&emsp;
             <a href="doc/FiniteElement.html" target="_blank">API 帮助</a>&emsp;
             <a id="test_finiteElement_add"  href="javascript:call(test_finiteElement_add)" class="tip-hotspot" data-tip="添加">Add</a>&emsp;
             <a id="test_finiteElement_update"  href="javascript:call(test_finiteElement_update)" class="tip-hotspot" data-tip="修改">Update</a>&emsp;
             <a id="test_finiteElement_delete"  href="javascript:call(test_finiteElement_delete)" class="tip-hotspot" data-tip="删除">Delete</a>&emsp;
             <a id="test_finiteElement_clear"  href="javascript:call(test_finiteElement_clear)" class="tip-hotspot" data-tip="清空">Clear</a>&emsp;
             <a id="test_finiteElement_focus"  href="javascript:call(test_finiteElement_focus)" class="tip-hotspot" data-tip="定位">Focus</a>&emsp;
             <a id="test_finiteElement_show"  href="javascript:call(test_finiteElement_show)" class="tip-hotspot" data-tip="显示">Show</a>&emsp;
             <a id="test_finiteElement_hide"  href="javascript:call(test_finiteElement_hide)" class="tip-hotspot" data-tip="隐藏">Hide</a>&emsp;
             <a id="test_finiteElement_get"  href="javascript:call(test_finiteElement_get)" class="tip-hotspot" data-tip="查询">Get</a><br><br>&emsp;
         </div>


         <div id="a_Fluid">
             <img width="24" height="24" src="images/fluid.png" /><strong>Fluid</strong>&emsp;<a class='totop' href="javascript:toTop()"> ↑Top</a>
             <br>&emsp;
             <a href="doc/Fluid.html" target="_blank">API 帮助</a>&emsp;
             <a id="test_fluid_add"  href="javascript:call(test_fluid_add)" class="tip-hotspot" data-tip="添加">Add</a>&emsp;

             <a id="test_fluid_addSource"  href="javascript:call(test_fluid_addSource)" class="tip-hotspot" data-tip="添加出水点">AddSource</a>&emsp;
             <a id="test_fluid_continueSource"  href="javascript:call(test_fluid_continueSource)" class="tip-hotspot" data-tip="激活出水点">ContinueSource</a>&emsp;
             <a id="test_fluid_stopSource"  href="javascript:call(test_fluid_stopSource)" class="tip-hotspot" data-tip="停止出水点">StopSource</a>&emsp;
             <a id="test_fluid_removeSource"  href="javascript:call(test_fluid_removeSource)" class="tip-hotspot" data-tip="移除出水点">RemoveSource</a>&emsp;

             <a id="test_fluid_update"  href="javascript:call(test_fluid_update)" class="tip-hotspot" data-tip="修改">Update</a>&emsp;
             <a id="test_fluid_pause"  href="javascript:call(test_fluid_pause)" class="tip-hotspot" data-tip="暂停">Pause</a>&emsp;
             <a id="test_fluid_continue"  href="javascript:call(test_fluid_continue)" class="tip-hotspot" data-tip="继续">Continue</a>&emsp;
             <a id="test_fluid_reset"  href="javascript:call(test_fluid_reset)" class="tip-hotspot" data-tip="重置">Reset</a>&emsp;
            
             <a id="test_fluid_delete"  href="javascript:call(test_fluid_delete)" class="tip-hotspot" data-tip="删除">Delete</a>&emsp;
             <a id="test_fluid_clear"  href="javascript:call(test_fluid_clear)" class="tip-hotspot" data-tip="清空">Clear</a>&emsp;
             <a id="test_fluid_focus"  href="javascript:call(test_fluid_focus)" class="tip-hotspot" data-tip="定位">Focus</a>&emsp;
             <a id="test_fluid_show"  href="javascript:call(test_fluid_show)" class="tip-hotspot" data-tip="显示">Show</a>&emsp;
             <a id="test_fluid_hide"  href="javascript:call(test_fluid_hide)" class="tip-hotspot" data-tip="隐藏">Hide</a>&emsp;
             <a id="test_fluid_get"  href="javascript:call(test_fluid_get)" class="tip-hotspot" data-tip="查询">Get</a>&emsp;
             <a id="test_tileLayer_enableFluid"  href="javascript:call(test_tileLayer_enableFluid)" class="tip-hotspot" data-tip="开启图层支持流体">EnableFluid</a><br><br>&emsp;
         </div>

        <div id="a_EditHelper">
            <img width="24" height="24" src="images/cb.png" /><strong>EditHelper</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br> &emsp;
            <a href="doc/EditHelper.html" target="_blank">API帮助</a> &emsp;
            <a id="test_editHelper_setParam"  href="javascript:call(test_editHelper_setParam)" class="tip-hotspot" data-tip="设置参数">SetParam</a> &emsp;
            <a id="test_editHelper_start"  href="javascript:call(test_editHelper_start)" class="tip-hotspot" data-tip="开始编辑">Start</a> &emsp;
            <a id="test_editHelper_cancel"  href="javascript:call(test_editHelper_cancel)" class="tip-hotspot" data-tip="取消编辑">Cancel</a> &emsp;
            <a id="test_editHelper_finish"  href="javascript:call(test_editHelper_finish)" class="tip-hotspot" data-tip="完成编辑">Finish</a> &emsp;
        </div>

        <div id="a_压力测试">
            <img width="24" height="24" src="images/stress.png" /><strong>压力测试</strong> &emsp;<a class='totop' href="javascript:toTop()">↑Top</a>
            <br>
            <ul>
                <li>&emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_3000_markers"  href="javascript:call(test_stress_add_3000_markers)">一次性创建3000个Marker</a>（测试批量创建接口）<br />
                </li>
                <li>&emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_update_3000_markers"  href="javascript:call(test_stress_update_3000_markers)">一次性修改3000个Marker</a>（测试批量修改性能）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_1000_tags"  href="javascript:call(test_stress_add_1000_tags)">一次性创建1000个标签</a>（测试批量创建接口）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_update_1000_tags"  href="javascript:call(test_stress_update_1000_tags)">一次性修改1000个标签</a>（测试批量修改性能）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_odline_creat"  href="javascript:call(test_stress_odline_creat)">一次性创建3000个ODLine </a>（测试批量创建接口）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_customObject_3000"  href="javascript:call(test_stress_add_customObject_3000)">一次性创建3000个CustomObject模拟车辆移动 </a>（测试批量创建接口）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_update_tagpos_200"  href="javascript:call(test_stress_update_tagpos_200)">连续200次修改标签位置</a>（测试频繁调用接口的效率）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_update_delete_3dpolygon"  href="javascript:call(test_stress_add_update_delete_3dpolygon)">频繁添加修改删除Polygon3D</a>（测试崩溃问题）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_heatmap_3000"  href="javascript:call(test_stress_add_heatmap_3000)">创建3000个热力点的HeatMap对象</a>（热力图压力测试）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_800_polygon"  href="javascript:call(test_stress_add_800_polygon)">创建800多个点的Polygon</a>（Polygon性能测试）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_800_3dpolygon"  href="javascript:call(test_stress_add_800_3dpolygon)">创建800多个点的Polygon3D</a>（Polygon3D性能测试）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_10000_polygon"  href="javascript:call(test_stress_add_10000_polygon)">创建超过10000个点的Polygon</a>（Polygon性能测试）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_add_10000_3dpolygon"  href="javascript:call(test_stress_add_10000_3dpolygon)">创建超过10000个点的Polygon3D</a>（Polygon3D性能测试）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_polygon_from_geojson"  href="javascript:call(test_stress_polygon_from_geojson)">从GeoJson创建多个Polygon</a>（测试GeoJson）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_3dpolygon_from_geojson"  href="javascript:call(test_stress_3dpolygon_from_geojson)">从GeoJson创建多个不同样式的Polygon3D</a>（测试GeoJson）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_polyline_show_hide_frequently"  href="javascript:call(test_stress_polyline_show_hide_frequently)">频繁显示|隐藏Polyline</a>（测试是否有部分对象无法显隐）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_polygon_show_hide_frequently"  href="javascript:call(test_stress_polygon_show_hide_frequently)">频繁显示|隐藏Polygon</a>（测试是否有部分对象无法显隐）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_3dpolygon_show_hide_frequently"  href="javascript:call(test_stress_3dpolygon_show_hide_frequently)">频繁显示|隐藏Polygon3D</a>（测试是否有部分对象无法显隐）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_3dpolygon_show_hide_frequently2"  href="javascript:call(test_stress_3dpolygon_show_hide_frequently2)">频繁显示|隐藏Polygon3D</a>（测试显示|隐藏引起的崩溃）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_callback_frequently"  href="javascript:call(test_stress_callback_frequently)">测试回调函数顺序是否错乱</a>（频繁调用接口看回调函数是否正确）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_playVideo_frequently"  href="javascript:call(test_stress_playVideo_frequently)">测试视频播放功能</a>（测试频繁开关视频引起的崩溃）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_cameratour_1000_keyframes"  href="javascript:call(test_stress_cameratour_1000_keyframes)">CameraTour添加1000个关键帧</a>（测试CameraTour关键帧的数量）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_disable_callback"  href="javascript:call(test_stress_disable_callback)">禁用回调测试</a>（测试禁用回调后的性能）<br />
                </li>
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_api_queue"  href="javascript:call(test_stress_api_queue)">测试API收发队列</a><br />
                </li> 
                <li> &emsp;<img src="images/stress_i.png" style="width:20px" /> <a id="test_stress_rtc_performence"  href="javascript:call(test_stress_rtc_performence)">测试WebRTC数据发送效率</a><br />
                </li>                                  
            </ul>
        </div>
        
        


        <p>
        </p>
    </div>
`;

    return s;
}
